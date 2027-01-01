import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { signInWithEmail, signUpWithEmail } from "@/lib/accounts";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { setSessionCookie } from "@/lib/session";

const emailSchema = z.object({
  provider: z.literal("email"),
  mode: z.enum(["signin", "signup"]),
  email: z.string().trim().email("Please enter a valid email address"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(128),
  name: z.string().trim().max(80).optional(),
});

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  const rate = checkRateLimit(`auth:${ip}`, 15, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many attempts. Please wait a minute and try again." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = emailSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid account details." },
      { status: 400 }
    );
  }

  const data = parsed.data;

  if (data.mode === "signup") {
    if (!data.name || data.name.trim().length < 2) {
      return NextResponse.json(
        { error: "Please enter your name to create an account." },
        { status: 400 }
      );
    }
    const result = await signUpWithEmail({
      email: data.email,
      password: data.password,
      name: data.name,
    });
    if (!result.ok) {
      return NextResponse.json({ error: result.error }, { status: 409 });
    }
    const res = NextResponse.json({ account: result.account }, { status: 201 });
    setSessionCookie(res, result.account);
    return res;
  }

  const result = await signInWithEmail({
    email: data.email,
    password: data.password,
  });
  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: 401 });
  }
  const res = NextResponse.json({ account: result.account }, { status: 200 });
  setSessionCookie(res, result.account);
  return res;
}
