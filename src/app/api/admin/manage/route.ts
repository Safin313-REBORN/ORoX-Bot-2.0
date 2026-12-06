import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";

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

async function writeJson(filename: string, data: unknown): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(
    path.join(DATA_DIR, filename),
    JSON.stringify(data, null, 2),
    "utf8"
  );
}

export async function POST(req: NextRequest) {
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

  let body: {
    action?: string;
    id?: string;
    status?: string;
    config?: Record<string, unknown>;
  };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  switch (body.action) {
    case "update_order_status": {
      if (!body.id || !body.status) {
        return NextResponse.json(
          { error: "Missing order id or status" },
          { status: 400 }
        );
      }
      const orders = await readJson<Array<Record<string, unknown>>>(
        "orders.json",
        []
      );
      const updated = orders.map((o) =>
        o.orderId === body.id ? { ...o, status: body.status } : o
      );
      await writeJson("orders.json", updated);
      return NextResponse.json({ ok: true });
    }

    case "delete_order": {
      if (!body.id) {
        return NextResponse.json({ error: "Missing order id" }, { status: 400 });
      }
      const orders = await readJson<Array<Record<string, unknown>>>(
        "orders.json",
        []
      );
      await writeJson(
        "orders.json",
        orders.filter((o) => o.orderId !== body.id)
      );
      return NextResponse.json({ ok: true });
    }

    case "delete_waitlist": {
      if (!body.id) {
        return NextResponse.json({ error: "Missing id" }, { status: 400 });
      }
      const rows = await readJson<Array<Record<string, unknown>>>(
        "waitlist.json",
        []
      );
      await writeJson(
        "waitlist.json",
        rows.filter((r) => r.id !== body.id)
      );
      return NextResponse.json({ ok: true });
    }

    case "delete_contact": {
      if (!body.id) {
        return NextResponse.json({ error: "Missing id" }, { status: 400 });
      }
      const rows = await readJson<Array<Record<string, unknown>>>(
        "contacts.json",
        []
      );
      await writeJson(
        "contacts.json",
        rows.filter((r) => r.id !== body.id)
      );
      return NextResponse.json({ ok: true });
    }

    case "delete_gallery": {
      if (!body.id) {
        return NextResponse.json({ error: "Missing id" }, { status: 400 });
      }
      const rows = await readJson<Array<Record<string, unknown>>>(
        "customer-gallery.json",
        []
      );
      await writeJson(
        "customer-gallery.json",
        rows.filter((r) => r.id !== body.id)
      );
      return NextResponse.json({ ok: true });
    }

    case "update_site_config": {
      const current = await readJson<Record<string, unknown>>(
        "site-config.json",
        {
          preorderOpen: true,
          maintenanceMode: false,
          announcement: "Batch 01 pre-orders open · Ships worldwide",
          priceUsd: 99,
          priceBdt: 11900,
        }
      );
      const next = { ...current, ...(body.config || {}) };
      await writeJson("site-config.json", next);
      return NextResponse.json({ ok: true, siteConfig: next });
    }

    default:
      return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  }
}
