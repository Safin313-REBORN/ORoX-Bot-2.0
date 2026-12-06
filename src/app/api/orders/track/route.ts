import fs from "node:fs/promises";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/rate-limit";

const ORDERS_FILE = path.join(process.cwd(), ".data", "orders.json");

export async function GET(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const rate = checkRateLimit(`track:${ip}`, 20, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many tracking requests. Please wait a minute." },
      { status: 429 }
    );
  }

  const orderId = (req.nextUrl.searchParams.get("orderId") || "")
    .trim()
    .toUpperCase();
  if (!/^ORX-[A-Z0-9]{4,12}$/.test(orderId)) {
    return NextResponse.json(
      { error: "Please enter a valid Order ID (e.g. ORX-A1B2C3)." },
      { status: 400 }
    );
  }

  try {
    const raw = await fs.readFile(ORDERS_FILE, "utf8");
    const orders = JSON.parse(raw) as Array<{
      orderId: string;
      status?: string;
      createdAt: string;
      items?: Array<{ qty: number }>;
      shipping?: { city?: string; country?: string };
    }>;

    const match = orders.find((o) => o.orderId?.toUpperCase() === orderId);
    if (!match) {
      return NextResponse.json(
        { error: "Order not found. Double-check your Order ID." },
        { status: 404 }
      );
    }

    // Return only non-PII status fields (prevents IDOR leakage)
    const totalUnits = (match.items || []).reduce((s, it) => s + (it.qty || 0), 0);
    return NextResponse.json({
      orderId: match.orderId,
      status: match.status || "pending",
      totalUnits,
      destination: [match.shipping?.city, match.shipping?.country]
        .filter(Boolean)
        .join(", "),
      createdAt: match.createdAt,
    });
  } catch {
    return NextResponse.json(
      { error: "Order not found." },
      { status: 404 }
    );
  }
}
