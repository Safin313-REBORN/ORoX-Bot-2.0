import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { AppProviders } from "@/components/providers/AppProviders";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CookieConsent } from "@/components/layout/CookieConsent";
import { IntroCurtain } from "@/components/motion/IntroCurtain";
import { CursorMotionSystem } from "@/components/motion/CursorMotionSystem";
import { StarfieldBackground } from "@/components/ui/StarfieldBackground";
import { OroxChatbot } from "@/components/chat/OroxChatbot";
import { AccountModal } from "@/components/auth/AccountModal";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://orox-website.vercel.app"
  ),
  alternates: {
    canonical: "./",
  },
  title: {
    default: "ORoX – Your desk, alive.",
    template: "%s | ORoX",
  },
  description:
    "ORoX is a desk companion robot that reacts to touch, shakes and movement, shows time and weather, speaks for you and works online or offline.",
  openGraph: {
    type: "website",
    title: "ORoX – Your desk, alive.",
    description:
      "ORoX is a desk companion robot that reacts to touch, shakes and movement, shows time and weather, speaks for you and works online or offline.",
    siteName: "ORoX",
  },
  twitter: {
    card: "summary_large_image",
    title: "ORoX – Your desk, alive.",
    description:
      "ORoX is a desk companion robot that reacts to touch, shakes and movement, shows time and weather, speaks for you and works online or offline.",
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
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PRODUCT_JSON_LD) }}
        />
        <AppProviders>
          <StarfieldBackground />
          <IntroCurtain />
          <CursorMotionSystem />
          <div className="relative z-10 flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <CookieConsent />
            <OroxChatbot />
            <AccountModal />
          </div>
        </AppProviders>
      </body>
    </html>
  );
}
