import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { AppProviders } from "@/components/providers/AppProviders";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CookieConsent } from "@/components/layout/CookieConsent";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://orox.example.com"
  ),
  title: {
    default: "ORoX — A tiny desk buddy that actually feels",
    template: "%s | ORoX",
  },
  description:
    "ORoX is a small IoT desk-companion robot with a 1.3-inch RGB display, expressive emotion faces, touch & shake reactions, sound, haptics, time & weather, and online/offline modes.",
  openGraph: {
    type: "website",
    title: "ORoX — A tiny desk buddy that actually feels",
    description:
      "Meet ORoX: an expressive IoT desk companion with a 1.3-inch RGB screen, touch & shake reactions, phone speech, and offline mode.",
    siteName: "ORoX",
  },
  twitter: {
    card: "summary_large_image",
    title: "ORoX — A tiny desk buddy that actually feels",
    description:
      "Expressive IoT desk-companion robot with a 1.3-inch RGB display, haptics, sound, and online/offline modes.",
  },
};

const PRODUCT_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "ORoX Desk Companion Robot",
  description:
    "A small IoT desk-companion robot with a 1.3-inch RGB display, emotion faces triggered by touch, shaking, and movement, speaker, haptic vibration, time and weather display, phone app control, and online/offline modes.",
  brand: {
    "@type": "Brand",
    name: "ORoX",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} dark`}
      suppressHydrationWarning
    >
      <body className="min-h-screen antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PRODUCT_JSON_LD) }}
        />
        <AppProviders>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <CookieConsent />
          </div>
        </AppProviders>
      </body>
    </html>
  );
}
