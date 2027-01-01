import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { OROX_PRODUCT } from "@/config/orox-product";
import { getDataDir } from "@/lib/data-dir";
import { sendOrderNotification } from "@/lib/email";
import { isValidPhoneNumber, normalizePhoneNumber, sendSms, sendWhatsApp } from "@/lib/messaging";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { getSessionAccount } from "@/lib/session";

const orderSchema = z.object({
  shipping: z.object({
    name: z.string().trim().min(2, "Recipient name is required").max(80),
    phone: z
      .string()
      .trim()
      .refine(isValidPhoneNumber, "Please enter a valid phone number"),
    whatsapp: z
      .string()
      .trim()
      .refine(
        (v) => !v || isValidPhoneNumber(v),
        "Please enter a valid WhatsApp number"
      )
      .optional()
      .or(z.literal("")),
    address: z.string().trim().min(4, "Street address is required").max(200),
    city: z.string().trim().min(2, "City is required").max(80),
    postalCode: z.string().trim().max(30).optional().or(z.literal("")),
    country: z.string().trim().min(2, "Country is required").max(80),
  }),
  payment: z
    .object({
      method: z.enum(["cod", "mobile_payment", "card"]).default("cod"),
      provider: z
        .enum(["cod", "bkash", "nagad", "rocket", "upay", "cellfin", "card"])
        .default("cod"),
      transactionId: z.string().trim().max(80).optional(),
    })
    .optional(),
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
    .min(1, "Your cart is empty"),
});

const ORDERS_FILE = path.join(getDataDir(), "orders.json");

export async function POST(req: NextRequest) {
  const account = getSessionAccount(req);
  if (!account) {
    return NextResponse.json(
      { error: "Please sign in before placing an order." },
      { status: 401 }
    );
  }

  const ip = getClientIp(req);
  const rate = checkRateLimit(`orders:${ip}`, 10, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many order requests. Please wait a minute." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = orderSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid order details." },
      { status: 400 }
    );
  }

  const { shipping, items, payment } = parsed.data;
  const orderId = `ORX-${crypto.randomBytes(6).toString("hex").toUpperCase()}`;
  const itemsSummary = items
    .map((it) => {
      const color = OROX_PRODUCT.colors[it.colorIndex]?.name ?? "Cloud";
      return `${OROX_PRODUCT.name} (${color}) x${it.qty}`;
    })
    .join(", ");
  const subtotalUsd = items.reduce((s, it) => {
    const unit =
      OROX_PRODUCT.colors[it.colorIndex]?.priceUsd ?? OROX_PRODUCT.priceUsd;
    return s + it.qty * unit;
  }, 0);
  const cityPostal = shipping.postalCode
    ? `${shipping.city} ${shipping.postalCode}`
    : shipping.city;
  const shippingAddress = `${shipping.name}, ${shipping.address}, ${cityPostal}, ${shipping.country}`;

  let existing: unknown[] = [];
  try {
    const raw = await fs.readFile(ORDERS_FILE, "utf8");
    existing = JSON.parse(raw) as unknown[];
  } catch {
    existing = [];
  }

  const record = {
    orderId,
    account,
    shipping,
    payment: payment || { method: "cod", provider: "cod" },
    items,
    subtotalUsd,
    createdAt: new Date().toISOString(),
  };

  await fs.mkdir(path.dirname(ORDERS_FILE), { recursive: true });
  await fs.writeFile(
    ORDERS_FILE,
    JSON.stringify([record, ...existing], null, 2),
    "utf8"
  );

  // Immediately push new order & customer account to Admin Panel
  const adminUrl =
    process.env.OROX_ADMIN_PANEL_URL ||
    "https://orox-bot-admin-panel.vercel.app";
  const adminKey =
    process.env.OROX_ADMIN_API_KEY || "orox-admin-bridge-2026";
  try {
    await Promise.all([
      fetch(`${adminUrl}/api/orders-sync`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-orox-admin-key": adminKey,
        },
        body: JSON.stringify({ order: record }),
        signal: AbortSignal.timeout(2500),
      }),
      fetch(`${adminUrl}/api/website-users`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-orox-admin-key": adminKey,
        },
        body: JSON.stringify({ user: account }),
        signal: AbortSignal.timeout(2500),
      }),
    ]);
  } catch {
    // Best-effort instant push
  }

  const phoneNorm = normalizePhoneNumber(shipping.phone);
  const whatsappNorm = shipping.whatsapp
    ? normalizePhoneNumber(shipping.whatsapp)
    : phoneNorm;

  const [emailRes, smsRes, whatsappRes] = await Promise.all([
    sendOrderNotification({
      orderId,
      customerName: account.name,
      customerContact: `${phoneNorm} · ${account.email || account.phone || "N/A"}`,
      provider: account.provider,
      itemsSummary,
      subtotalUsd,
      shippingAddress: `${shippingAddress} (Tel: ${phoneNorm}, WA: ${whatsappNorm})`,
      replyTo: account.email,
    }),
    sendSms(
      phoneNorm,
      `ORoX Order Confirmed! Order ID: ${orderId}. ${itemsSummary}. Total: ৳${subtotalUsd} BDT. We'll notify you on dispatch.`
    ),
    sendWhatsApp(
      whatsappNorm,
      `ORoX Order Confirmed!\nOrder ID: ${orderId}\nItems: ${itemsSummary}\nTotal: ৳${subtotalUsd} BDT\nDelivery: ${shippingAddress}`
    ),
  ]);

  return NextResponse.json(
    {
      orderId,
      subtotalUsd,
      itemsSummary,
      shippingAddress,
      emailSent: emailRes.sent,
      smsSent: smsRes.sent,
      whatsappSent: whatsappRes.sent,
    },
    { status: 201 }
  );
}
