import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  signInWithEmail,
  signInWithGoogle,
  signInWithPhone,
  signUpWithEmail,
} from "@/lib/accounts";
import { checkRateLimit } from "@/lib/rate-limit";

const googleSchema = z.object({
  provider: z.literal("google"),
  email: z.string().trim().email("Please enter a valid Google email"),
  name: z.string().trim().min(2, "Please enter your name").max(80),
});

const phoneSchema = z.object({
  provider: z.literal("phone"),
  phone: z
    .string()
    .trim()
    .transform((v) => v.replace(/[\s\-()]/g, ""))
    .refine(
      (v) => /^(?:\+880|880|0)1[3-9]\d{8}$/.test(v),
      "Please enter a valid Bangladeshi phone number (e.g. +880 1712-345678 or 01712345678)"
    ),
  name: z.string().trim().min(2, "Please enter your name").max(80),
});

const emailSchema = z.object({
  provider: z.literal("email"),
  mode: z.enum(["signin", "signup"]),
  email: z.string().trim().email("Please enter a valid email address"),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters")
    .max(128),
  name: z.string().trim().max(80).optional(),
});

const accountRequestSchema = z.discriminatedUnion("provider", [
  googleSchema,
  phoneSchema,
  emailSchema,
]);

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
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

  const parsed = accountRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid account details." },
      { status: 400 }
    );
  }

  const data = parsed.data;

  if (data.provider === "google") {
    const account = await signInWithGoogle({
      email: data.email,
      name: data.name,
    });
    return NextResponse.json({ account }, { status: 200 });
  }

  if (data.provider === "phone") {
    const account = await signInWithPhone({
      phone: data.phone,
      name: data.name,
    });
    return NextResponse.json({ account }, { status: 200 });
  }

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
    return NextResponse.json({ account: result.account }, { status: 201 });
  }

  const result = await signInWithEmail({
    email: data.email,
    password: data.password,
  });
  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: 401 });
  }
  return NextResponse.json({ account: result.account }, { status: 200 });
}
