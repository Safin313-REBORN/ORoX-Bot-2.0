import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  isTwilioSmsConfigured,
  isValidPhoneNumber,
  normalizePhoneNumber,
  sendSms,
} from "@/lib/messaging";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

const OTP_COOKIE_NAME = "orox_phone_otp";
const OTP_TTL_SECONDS = 300; // 5 minutes

const sendOtpSchema = z.object({
  phone: z
    .string()
    .trim()
    .refine(isValidPhoneNumber, "Please enter a valid phone number (e.g. +880 1712-345678 or 01712345678)"),
  name: z.string().trim().min(2, "Please enter your name").max(80).optional(),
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

function signOtpPayload(phone: string, otp: string, exp: number): string {
  const data = Buffer.from(
    JSON.stringify({ phone, otpHash: crypto.createHash("sha256").update(otp).digest("hex"), exp }),
    "utf8"
  ).toString("base64url");
  const sig = crypto
    .createHmac("sha256", getOtpSecret())
    .update(data)
    .digest("base64url");
  return `${data}.${sig}`;
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  const rate = checkRateLimit(`otp-send:${ip}`, 5, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many OTP requests. Please wait a minute and try again." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = sendOtpSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid phone number." },
      { status: 400 }
    );
  }

  if (!isTwilioSmsConfigured()) {
    return NextResponse.json(
      {
        unconfigured: true,
        error:
          "SMS OTP is not configured yet. Add TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, and TWILIO_PHONE_NUMBER in Vercel environment variables.",
      },
      { status: 503 }
    );
  }

  const phone = normalizePhoneNumber(parsed.data.phone);
  const otp = String(crypto.randomInt(100000, 1000000));
  const exp = Math.floor(Date.now() / 1000) + OTP_TTL_SECONDS;

  const smsResult = await sendSms(
    phone,
    `Your ORoX verification code is ${otp}. Valid for 5 minutes.`
  );
  if (!smsResult.sent) {
    return NextResponse.json(
      { error: smsResult.error || "Could not send OTP SMS. Please try again." },
      { status: 502 }
    );
  }

  const token = signOtpPayload(phone, otp, exp);
  const res = NextResponse.json(
    { ok: true, phone, message: "Verification code sent via SMS." },
    { status: 200 }
  );
  res.cookies.set(OTP_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: OTP_TTL_SECONDS,
  });
  return res;
}
