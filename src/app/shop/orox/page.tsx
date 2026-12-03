import type { Metadata } from "next";
import { OROX_PRODUCT } from "@/config/orox-product";
import { OroxProductPage } from "@/components/shop/OroxProductPage";

export const metadata: Metadata = {
  title: "ORoX – Buy the desk companion",
  description:
    "ORoX is a desk companion robot with emotion faces, a 1.3 inch RGB display, sound, vibration, time and weather, and a phone app. Works online and offline.",
  alternates: {
    canonical: "/shop/orox",
  },
  openGraph: {
    title: "ORoX – Buy the desk companion",
    description:
      "Pre-order ORoX v1. Emotion faces triggered by touch, shaking, and movement, 1.3 inch RGB display, sound, haptics, and online/offline modes.",
    url: "/shop/orox",
  },
};

const PRODUCT_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: OROX_PRODUCT.name,
  description: OROX_PRODUCT.tagline,
  brand: { "@type": "Brand", name: "ORoX" },
  offers: {
    "@type": "Offer",
    priceCurrency: "USD",
    price: String(OROX_PRODUCT.priceUsd),
    availability: "https://schema.org/PreOrder",
    description: "Placeholder price; ship date TBA",
  },
};

const BREADCRUMB_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "/" },
    { "@type": "ListItem", position: 2, name: "Shop", item: "/shop/orox" },
    { "@type": "ListItem", position: 3, name: "ORoX", item: "/shop/orox" },
  ],
};

export default function ShopOroxRoute() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(PRODUCT_SCHEMA) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }}
      />
      <OroxProductPage />
    </>
  );
}
