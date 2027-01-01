import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { OROX_PRODUCT } from "@/config/orox-product";
import { getDataDir } from "@/lib/data-dir";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { getSessionAccount } from "@/lib/session";

const initSchema = z.object({
  shipping: z.object({
    name: z.string().trim().min(2).max(80),
    address: z.string().trim().min(4).max(200),
    city: z.string().trim().min(2).max(80),
    postalCode: z.string().trim().max(30).optional().or(z.literal("")),
    country: z.string().trim().min(2).max(80),
  }),
  items: z
    .array(
      z.object({
        colorIndex: z
          .number()
          .int()
          .min(0)
          .max(OROX_PRODUCT.colors.length - 1),
        qty: z.number().int().min(1).max(OROX_PRODUCT.maxQtyPerColor),
      })
    )
    .min(1),
});

const ORDERS_FILE = path.join(getDataDir(), "orders.json");

export async function POST(req: NextRequest) {
  const account = getSessionAccount(req);
  if (!account) {
    return NextResponse.json(
      { error: "Please sign in before paying by card." },
      { status: 401 }
    );
  }

  const ip = getClientIp(req);
  const rate = checkRateLimit(`sslcz:${ip}`, 10, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many payment requests. Please wait a minute." },
      { status: 429 }
    );
  }

  const storeId = process.env.SSLCZ_STORE_ID?.trim();
  const storePasswd = process.env.SSLCZ_STORE_PASSWD?.trim();
  if (!storeId || !storePasswd) {
    return NextResponse.json(
      {
        unconfigured: true,
        error:
          "SSLCommerz is not configured yet. Add SSLCZ_STORE_ID and SSLCZ_STORE_PASSWD in Vercel environment variables.",
      },
      { status: 503 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = initSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid checkout details." },
      { status: 400 }
    );
  }

  const { shipping, items } = parsed.data;
  const orderId = `ORX-${crypto.randomBytes(6).toString("hex").toUpperCase()}`;
  const subtotalBdt = items.reduce((s, it) => {
    const unit =
      OROX_PRODUCT.colors[it.colorIndex]?.priceUsd ?? OROX_PRODUCT.priceUsd;
    return s + it.qty * unit;
  }, 0);
  const itemsSummary = items
    .map((it) => {
      const color = OROX_PRODUCT.colors[it.colorIndex]?.name ?? "Combo";
      return `${OROX_PRODUCT.name} (${color}) x${it.qty}`;
    })
    .join(", ");

  // Save pending order before redirecting to SSLCommerz
  let existing: Array<Record<string, unknown>> = [];
  try {
    const raw = await fs.readFile(ORDERS_FILE, "utf8");
    existing = JSON.parse(raw) as Array<Record<string, unknown>>;
  } catch {
    existing = [];
  }

  const record = {
    orderId,
    status: "pending_payment",
    account,
    shipping,
    payment: { method: "card", provider: "sslcommerz" },
    items,
    subtotalUsd: subtotalBdt,
    createdAt: new Date().toISOString(),
  };

  await fs.mkdir(path.dirname(ORDERS_FILE), { recursive: true });
  await fs.writeFile(
    ORDERS_FILE,
    JSON.stringify([record, ...existing], null, 2),
    "utf8"
  );

  const isLive = process.env.SSLCZ_IS_LIVE === "true";
  const endpoint = isLive
    ? "https://securepay.sslcommerz.com/gwprocess/v4/api.php"
    : "https://sandbox.sslcommerz.com/gwprocess/v4/api.php";

  const origin = req.nextUrl.origin;
  const form = new URLSearchParams({
    store_id: storeId,
    store_passwd: storePasswd,
    total_amount: String(subtotalBdt),
    currency: "BDT",
    tran_id: orderId,
    success_url: `${origin}/api/payment/sslcommerz/callback?status=success`,
    fail_url: `${origin}/api/payment/sslcommerz/callback?status=fail`,
    cancel_url: `${origin}/api/payment/sslcommerz/callback?status=cancel`,
    ipn_url: `${origin}/api/payment/sslcommerz/callback?status=ipn`,
    shipping_method: "Courier",
    product_name: itemsSummary.slice(0, 250),
    product_category: "Electronics",
    product_profile: "physical-goods",
    cus_name: shipping.name,
    cus_email: account.email || "customer@orox.bot",
    cus_add1: shipping.address,
    cus_city: shipping.city,
    cus_postcode: shipping.postalCode || "1205",
    cus_country: shipping.country,
    cus_phone: account.phone || "+8801700000000",
    ship_name: shipping.name,
    ship_add1: shipping.address,
    ship_city: shipping.city,
    ship_postcode: shipping.postalCode || "1205",
    ship_country: shipping.country,
    multi_card_name: "visacard,mastercard,amexcard",
  });

  try {
    const sslRes = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: form.toString(),
    });
    const data = (await sslRes.json()) as {
      status?: string;
      GatewayPageURL?: string;
      failedreason?: string;
    };

    if (data.status !== "SUCCESS" || !data.GatewayPageURL) {
      return NextResponse.json(
        {
          error:
            data.failedreason ||
            "Could not initialize SSLCommerz payment session.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      { ok: true, gatewayUrl: data.GatewayPageURL, orderId },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Network error connecting to SSLCommerz." },
      { status: 502 }
    );
  }
}
