import { NextRequest, NextResponse } from "next/server";
import { waitlistSchema } from "@/lib/validation";
import { checkRateLimit } from "@/lib/rate-limit";
import { saveWaitlistEntry } from "@/lib/storage";
import { sendWaitlistConfirmation } from "@/lib/email";

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const rate = checkRateLimit(`waitlist:${ip}`, 8, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many requests. Please wait a minute and try again." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = waitlistSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: parsed.error.issues[0]?.message || "Invalid input.",
        issues: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const result = await saveWaitlistEntry(parsed.data);

  if (result.status === "duplicate") {
    return NextResponse.json(
      {
        status: "duplicate",
        message: "You're already on the ORoX waitlist! We'll keep you posted.",
      },
      { status: 200 }
    );
  }

  await sendWaitlistConfirmation({
    email: parsed.data.email,
    name: parsed.data.name || undefined,
  });

  return NextResponse.json(
    {
      status: "created",
      message: "You're on the list! Check your inbox for updates soon.",
    },
    { status: 201 }
  );
}
