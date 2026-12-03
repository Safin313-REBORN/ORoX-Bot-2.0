import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://orox.example.com";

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
    "/blog",
    "/blog/meet-orox-tiny-desk-buddy",
    "/blog/designing-offline-first-emotions",
    "/privacy",
    "/terms",
    "/cookies",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
