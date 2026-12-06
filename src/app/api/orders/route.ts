import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { OROX_PRODUCT } from "@/config/orox-product";
import { sendOrderNotification } from "@/lib/email";
import { checkRateLimit } from "@/lib/rate-limit";

const orderSchema = z.object({
  account: z.object({
    id: z.string().min(1),
    name: z.string().min(1),
    provider: z.enum(["google", "phone", "email"]),
    email: z.string().optional(),
    phone: z.string().optional(),
  }),
  shipping: z.object({
    name: z.string().trim().min(2, "Recipient name is required").max(80),
    address: z.string().trim().min(4, "Street address is required").max(200),
    city: z.string().trim().min(2, "City is required").max(80),
    postalCode: z.string().trim().min(2, "Postal code is required").max(30),
    country: z.string().trim().min(2, "Country is required").max(80),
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
    .min(1, "Your cart is empty"),
});

const ORDERS_FILE = path.join(process.cwd(), ".data", "orders.json");

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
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

  const { account, shipping, items } = parsed.data;
  const orderId = `ORX-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;
  const itemsSummary = items
    .map((it) => {
      const color = OROX_PRODUCT.colors[it.colorIndex]?.name ?? "Cloud";
      return `${OROX_PRODUCT.name} (${color}) x${it.qty}`;
    })
    .join(", ");
  const totalQty = items.reduce((s, it) => s + it.qty, 0);
  const subtotalUsd = totalQty * OROX_PRODUCT.priceUsd;
  const shippingAddress = `${shipping.name}, ${shipping.address}, ${shipping.city} ${shipping.postalCode}, ${shipping.country}`;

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

  const { sent: emailSent } = await sendOrderNotification({
    orderId,
    customerName: account.name,
    customerContact: account.email || account.phone || "N/A",
    provider: account.provider,
    itemsSummary,
    subtotalUsd,
    shippingAddress,
    replyTo: account.email,
  });

  return NextResponse.json(
    {
      orderId,
      subtotalUsd,
      itemsSummary,
      shippingAddress,
      emailSent,
    },
    { status: 201 }
  );
}
