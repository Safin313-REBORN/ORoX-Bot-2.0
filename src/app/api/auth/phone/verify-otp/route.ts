import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { signInWithPhone } from "@/lib/accounts";
import { isValidPhoneNumber, normalizePhoneNumber } from "@/lib/messaging";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { setSessionCookie } from "@/lib/session";

const OTP_COOKIE_NAME = "orox_phone_otp";

const verifyOtpSchema = z.object({
  phone: z.string().trim().refine(isValidPhoneNumber, "Invalid phone number"),
  otp: z
    .string()
    .trim()
    .regex(/^\d{6}$/, "Please enter the 6-digit verification code"),
  name: z.string().trim().min(2, "Please enter your name").max(80),
});

function getOtpSecret(): string {
  return (
    process.env.SESSION_SECRET ||
    process.env.OROX_ADMIN_API_KEY ||
    process.env.GOOGLE_CLIENT_SECRET ||
    process.env.TWILIO_AUTH_TOKEN ||
    "orox-dev-otp-secret"
  );
}

function verifyOtpToken(
  token: string,
  expectedPhone: string,
  submittedOtp: string
): boolean {
  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const [data, sig] = parts;
  if (!data || !sig) return false;

  const expectedSig = crypto
    .createHmac("sha256", getOtpSecret())
    .update(data)
    .digest("base64url");

  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (
    sigBuf.length !== expBuf.length ||
    !crypto.timingSafeEqual(sigBuf, expBuf)
  ) {
    return false;
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(data, "base64url").toString("utf8")
    ) as { phone?: string; otpHash?: string; exp?: number };
    if (
      !parsed.phone ||
      !parsed.otpHash ||
      typeof parsed.exp !== "number" ||
      parsed.exp < Math.floor(Date.now() / 1000) ||
      parsed.phone !== expectedPhone
    ) {
      return false;
    }

    const submittedHash = crypto
      .createHash("sha256")
      .update(submittedOtp)
      .digest("hex");
    const a = Buffer.from(submittedHash);
    const b = Buffer.from(parsed.otpHash);
    return a.length === b.length && crypto.timingSafeEqual(a, b);
  } catch {
    return false;
  }
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  const rate = checkRateLimit(`otp-verify:${ip}`, 10, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many verification attempts. Please wait a minute." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = verifyOtpSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid verification details." },
      { status: 400 }
    );
  }

  const phone = normalizePhoneNumber(parsed.data.phone);
  const token = req.cookies.get(OTP_COOKIE_NAME)?.value;
  if (!token || !verifyOtpToken(token, phone, parsed.data.otp)) {
    return NextResponse.json(
      { error: "Invalid or expired verification code." },
      { status: 401 }
    );
  }

  const account = await signInWithPhone({
    phone,
    name: parsed.data.name,
  });

  const res = NextResponse.json({ account }, { status: 200 });
  res.cookies.set(OTP_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  setSessionCookie(res, account);
  return res;
}
