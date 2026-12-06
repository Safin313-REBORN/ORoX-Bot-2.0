import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { getGalleryReviews } from "@/lib/gallery";
import { OROX_PRODUCT } from "@/config/orox-product";

const DATA_DIR = path.join(process.cwd(), ".data");

function checkAdminAuth(req: NextRequest): "ok" | "unconfigured" | "unauthorized" {
  const expected = process.env.OROX_ADMIN_API_KEY;
  if (!expected) return "unconfigured";
  const provided = req.headers.get("x-orox-admin-key") || "";
  const a = Buffer.from(provided);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return "unauthorized";
  }
  return "ok";
}

async function readJson<T>(filename: string, fallback: T): Promise<T> {
  try {
    const raw = await fs.readFile(path.join(DATA_DIR, filename), "utf8");
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export async function GET(req: NextRequest) {
  const auth = checkAdminAuth(req);
  if (auth === "unconfigured") {
    return NextResponse.json(
      { error: "Admin bridge API key is not configured on server." },
      { status: 503 }
    );
  }
  if (auth === "unauthorized") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [orders, waitlist, contacts, accountsRaw, gallery, siteConfig] =
    await Promise.all([
      readJson<Array<Record<string, unknown>>>("orders.json", []),
      readJson<Array<Record<string, unknown>>>("waitlist.json", []),
      readJson<Array<Record<string, unknown>>>("contacts.json", []),
      readJson<Array<Record<string, unknown>>>("accounts.json", []),
      getGalleryReviews(),
      readJson<Record<string, unknown>>("site-config.json", {
        preorderOpen: true,
        maintenanceMode: false,
        announcement: "Batch 01 pre-orders open · Ships worldwide",
        priceUsd: OROX_PRODUCT.priceUsd,
        priceBdt: 11900,
      }),
    ]);

  const accounts = accountsRaw.map((acc) => ({
    id: acc.id,
    provider: acc.provider,
    name: acc.name,
    email: acc.email,
    phone: acc.phone,
    createdAt: acc.createdAt,
  }));

  return NextResponse.json({
    ok: true,
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://orox-website.vercel.app",
    timestamp: new Date().toISOString(),
    stats: {
      orders: orders.length,
      waitlist: waitlist.length,
      contacts: contacts.length,
      accounts: accounts.length,
      gallery: gallery.length,
    },
    orders,
    waitlist,
    contacts,
    accounts,
    gallery,
    siteConfig,
  });
}
