import { NextRequest, NextResponse } from "next/server";
import { recordVisitorEvent } from "@/lib/analytics-store";

export async function POST(req: NextRequest) {
  let body: {
    sessionId?: string;
    eventType?: "heartbeat" | "pageview" | "click";
    path?: string;
    label?: string;
    activeDeltaSeconds?: number;
    account?: {
      id?: string;
      name?: string;
      email?: string;
      provider?: string;
    } | null;
  };

  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const sessionId = (body.sessionId || "").trim();
  if (!sessionId || sessionId.length > 80) {
    return NextResponse.json({ error: "Missing sessionId" }, { status: 400 });
  }

  const ua = req.headers.get("user-agent") || "";
  const device = /mobile|android|iphone|ipad/i.test(ua) ? "Mobile" : "Desktop";

  await recordVisitorEvent({
    sessionId,
    eventType: body.eventType || "heartbeat",
    path: body.path || "/",
    label: body.label,
    activeDeltaSeconds: body.activeDeltaSeconds,
    account: body.account || null,
    device,
  });

  if (body.account && (body.account.email || body.account.name || body.account.id)) {
    const adminUrl =
      process.env.OROX_ADMIN_PANEL_URL ||
      "https://orox-bot-admin-panel.vercel.app";
    const adminKey =
      process.env.OROX_ADMIN_API_KEY || "orox-admin-bridge-2026";
    try {
      await fetch(`${adminUrl}/api/website-users`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-orox-admin-key": adminKey,
        },
        body: JSON.stringify({
          user: {
            id: body.account.id || sessionId,
            provider: body.account.provider || "session",
            name: body.account.name || body.account.email || "ORoX User",
            email: body.account.email,
            createdAt: new Date().toISOString(),
          },
        }),
        signal: AbortSignal.timeout(2000),
      });
    } catch {
      // Best-effort sync
    }
  }

  return NextResponse.json({ ok: true });
}
