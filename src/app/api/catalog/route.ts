import fs from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { getDataDir } from "@/lib/data-dir";
import { OROX_PRODUCT } from "@/config/orox-product";

const DATA_DIR = getDataDir();

async function readJson<T>(filename: string, fallback: T): Promise<T> {
  try {
    const raw = await fs.readFile(path.join(DATA_DIR, filename), "utf8");
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export async function GET() {
  const [products, siteConfig, promos] = await Promise.all([
    readJson<Array<Record<string, unknown>>>("products.json", []),
    readJson<Record<string, unknown>>("site-config.json", {
      preorderOpen: true,
      maintenanceMode: false,
      announcement: "Batch 01 pre-orders open · Ships worldwide",
      priceUsd: OROX_PRODUCT.priceUsd,
      priceBdt: OROX_PRODUCT.priceBdt,
    }),
    readJson<Array<Record<string, unknown>>>("promos.json", []),
  ]);

  const activeProducts = products.filter((p) => p.status === "active");
  const activePromos = promos
    .filter((p) => p.active === true)
    .map((p) => ({
      code: p.code,
      discountType: p.discountType,
      value: p.value,
      note: p.note,
    }));

  return NextResponse.json({
    ok: true,
    siteConfig,
    products: activeProducts,
    promos: activePromos,
  });
}
