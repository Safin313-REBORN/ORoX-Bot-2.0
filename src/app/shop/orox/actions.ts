"use server";

import { z } from "zod";
import { OROX_PRODUCT } from "@/config/orox-product";

const checkoutSchema = z.object({
  items: z
    .array(
      z.object({
        colorIndex: z.number().int().min(0).max(OROX_PRODUCT.colors.length - 1),
        qty: z.number().int().min(1).max(OROX_PRODUCT.maxQtyPerColor),
      })
    )
    .min(1, "Your cart is empty"),
});

export interface CheckoutResult {
  ok: boolean;
  url?: string;
  unconfigured?: boolean;
  message: string;
}

export interface CheckoutProvider {
  createSession(
    items: Array<{ colorIndex: number; qty: number }>
  ): Promise<CheckoutResult>;
}

class StripeCheckoutProvider implements CheckoutProvider {
  async createSession(
    items: Array<{ colorIndex: number; qty: number }>
  ): Promise<CheckoutResult> {
    const secretKey = process.env.STRIPE_SECRET_KEY;
    if (!secretKey) {
      return {
        ok: false,
        unconfigured: true,
        message:
          "Checkout is in preview mode. Add STRIPE_SECRET_KEY in env to enable Stripe test checkout.",
      };
    }

    const siteUrl =
      process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

    const params = new URLSearchParams();
    params.append("mode", "payment");
    params.append("success_url", `${siteUrl}/shop/orox?checkout=success`);
    params.append("cancel_url", `${siteUrl}/shop/orox?checkout=cancelled`);

    items.forEach((item, index) => {
      const color = OROX_PRODUCT.colors[item.colorIndex];
      params.append(
        `line_items[${index}][price_data][currency]`,
        "usd"
      );
      params.append(
        `line_items[${index}][price_data][product_data][name]`,
        `${OROX_PRODUCT.name} (${color?.name ?? "Cloud"})`
      );
      params.append(
        `line_items[${index}][price_data][unit_amount]`,
        String((color?.priceUsd ?? OROX_PRODUCT.priceUsd) * 100)
      );
      params.append(`line_items[${index}][quantity]`, String(item.qty));
    });

    const res = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${secretKey}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: params.toString(),
    });

    if (!res.ok) {
      return {
        ok: false,
        message: "Unable to start Stripe checkout session right now.",
      };
    }

    const session = (await res.json()) as { url?: string };
    return {
      ok: true,
      url: session.url,
      message: "Redirecting to Stripe Checkout...",
    };
  }
}

const defaultProvider: CheckoutProvider = new StripeCheckoutProvider();

export async function createCheckoutSession(
  rawInput: unknown
): Promise<CheckoutResult> {
  const parsed = checkoutSchema.safeParse(rawInput);
  if (!parsed.success) {
    return {
      ok: false,
      message: parsed.error.issues[0]?.message || "Invalid cart items.",
    };
  }
  return defaultProvider.createSession(parsed.data.items);
}
