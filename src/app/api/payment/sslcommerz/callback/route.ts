import fs from "node:fs/promises";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { getDataDir } from "@/lib/data-dir";

const ORDERS_FILE = path.join(getDataDir(), "orders.json");

async function markOrderStatus(
  orderId: string,
  status: string,
  valId?: string
): Promise<void> {
  try {
    const raw = await fs.readFile(ORDERS_FILE, "utf8");
    const orders = JSON.parse(raw) as Array<Record<string, unknown>>;
    const updated = orders.map((o) =>
      o.orderId === orderId
        ? {
            ...o,
            status,
            ...(valId ? { paymentValId: valId } : {}),
            updatedAt: new Date().toISOString(),
          }
        : o
    );
    await fs.writeFile(ORDERS_FILE, JSON.stringify(updated, null, 2), "utf8");
  } catch {
    // ignore ephemeral file errors
  }
}

async function handleCallback(req: NextRequest) {
  const statusParam = req.nextUrl.searchParams.get("status") || "fail";
  let tranId = req.nextUrl.searchParams.get("tran_id") || "";
  let valId = req.nextUrl.searchParams.get("val_id") || "";

  if (req.method === "POST") {
    try {
      const form = await req.formData();
      tranId = String(form.get("tran_id") || tranId);
      valId = String(form.get("val_id") || valId);
    } catch {
      // ignore
    }
  }

  const origin = req.nextUrl.origin;

  if (statusParam === "cancel") {
    if (tranId) await markOrderStatus(tranId, "cancelled");
    return NextResponse.redirect(
      `${origin}/checkout?payment=cancelled&orderId=${encodeURIComponent(tranId)}`,
      303
    );
  }

  if (statusParam !== "success" && statusParam !== "ipn") {
    if (tranId) await markOrderStatus(tranId, "payment_failed");
    return NextResponse.redirect(
      `${origin}/checkout?payment=failed&orderId=${encodeURIComponent(tranId)}`,
      303
    );
  }

  const storeId = process.env.SSLCZ_STORE_ID?.trim();
  const storePasswd = process.env.SSLCZ_STORE_PASSWD?.trim();
  if (!storeId || !storePasswd || !valId) {
    return NextResponse.redirect(
      `${origin}/checkout?payment=failed&orderId=${encodeURIComponent(tranId)}`,
      303
    );
  }

  const isLive = process.env.SSLCZ_IS_LIVE === "true";
  const validatorBase = isLive
    ? "https://securepay.sslcommerz.com/validator/api/validationserverAPI.php"
    : "https://sandbox.sslcommerz.com/validator/api/validationserverAPI.php";

  const verifyUrl = `${validatorBase}?val_id=${encodeURIComponent(
    valId
  )}&store_id=${encodeURIComponent(storeId)}&store_passwd=${encodeURIComponent(
    storePasswd
  )}&format=json`;

  try {
    const verifyRes = await fetch(verifyUrl);
    const verifyData = (await verifyRes.json()) as {
      status?: string;
      tran_id?: string;
    };

    const valid =
      verifyData.status === "VALID" || verifyData.status === "VALIDATED";
    if (!valid || (tranId && verifyData.tran_id !== tranId)) {
      if (tranId) await markOrderStatus(tranId, "payment_failed");
      return NextResponse.redirect(
        `${origin}/checkout?payment=failed&orderId=${encodeURIComponent(tranId)}`,
        303
      );
    }

    const finalOrderId = verifyData.tran_id || tranId;
    if (finalOrderId) {
      await markOrderStatus(finalOrderId, "paid", valId);
    }

    if (statusParam === "ipn") {
      return NextResponse.json({ ok: true, orderId: finalOrderId }, { status: 200 });
    }

    return NextResponse.redirect(
      `${origin}/checkout?payment=success&orderId=${encodeURIComponent(
        finalOrderId
      )}`,
      303
    );
  } catch {
    return NextResponse.redirect(
      `${origin}/checkout?payment=failed&orderId=${encodeURIComponent(tranId)}`,
      303
    );
  }
}

export async function POST(req: NextRequest) {
  return handleCallback(req);
}

export async function GET(req: NextRequest) {
  return handleCallback(req);
}
