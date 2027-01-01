import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://orox-website.vercel.app";

  const routes = [
    "",
    "/shop/orox",
    "/features",
    "/how-it-works",
    "/app",
    "/waitlist",
    "/about",
    "/faq",
    "/contact",
    "/gallery",
    "/blog",
    "/blog/meet-orox-tiny-desk-buddy",
    "/blog/designing-offline-first-emotions",
    "/privacy",
    "/terms",
    "/cookies",
    "/refund-policy",
    "/shipping-policy",
    "/warranty",
    "/track-order",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
