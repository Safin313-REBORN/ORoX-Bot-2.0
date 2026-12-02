import { NextRequest, NextResponse } from "next/server";
import { contactSchema } from "@/lib/validation";
import { checkRateLimit } from "@/lib/rate-limit";
import { saveContactMessage } from "@/lib/storage";
import { sendContactNotification } from "@/lib/email";

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const rate = checkRateLimit(`contact:${ip}`, 5, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many messages sent. Please wait a minute and try again." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: parsed.error.issues[0]?.message || "Invalid input.",
        issues: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  await saveContactMessage(parsed.data);
  await sendContactNotification(parsed.data);

  return NextResponse.json(
    {
      status: "sent",
      message: "Thanks for reaching out! We'll reply within 1–2 business days.",
    },
    { status: 201 }
  );
}
