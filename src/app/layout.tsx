import type { Metadata } from "next";
import localFont from "next/font/local";
import {
  Inter,
  JetBrains_Mono,
  Noto_Sans_Arabic,
  Noto_Sans_JP,
  Noto_Sans_SC,
  Space_Grotesk,
} from "next/font/google";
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
import { VisitorTracker } from "@/components/analytics/VisitorTracker";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin", "latin-ext"],
  variable: "--font-heading",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin", "latin-ext"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const notoSansBengali = localFont({
  src: "./fonts/NotoSansBengali-Variable.woff2",
  weight: "100 900",
  style: "normal",
  variable: "--font-bn",
  display: "swap",
  preload: false,
});

const notoSansArabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ar",
  display: "swap",
  preload: false,
});

const notoSansJP = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ja",
  display: "swap",
  preload: false,
});

const notoSansSC = Noto_Sans_SC({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-zh",
  display: "swap",
  preload: false,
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
      data-lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} ${notoSansBengali.variable} ${notoSansArabic.variable} ${notoSansJP.variable} ${notoSansSC.variable}`}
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
            <VisitorTracker />
          </div>
        </AppProviders>
      </body>
    </html>
  );
}
