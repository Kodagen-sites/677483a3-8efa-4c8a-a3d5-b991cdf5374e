import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/content/site-config";
import Header from "@/components/headers/Header";
import Footer from "@/components/Footer";
import { CookieConsent } from "@/components/CookieConsent";
import EditorBridge from "@/components/__kodagen/EditorBridge";
import { CartProvider } from "@/components/cart/CartContext";
import { CartFlow } from "@/components/cart/CartFlow";
import { FilmGrain, Vignette, ScrollProgress } from "@/components/motion";
import { img } from "@/lib/assets";

const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fraunces",
  axes: ["SOFT", "WONK"],
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.seo.siteUrl),
  title: {
    default: siteConfig.seo.title,
    template: `%s — ${siteConfig.company.name}`,
  },
  description: siteConfig.seo.description,
  keywords: [...siteConfig.seo.keywords],
  openGraph: {
    type: "website",
    locale: siteConfig.seo.locale,
    siteName: siteConfig.company.name,
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    images: [{ url: img("og-image"), width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
  },
  alternates: { canonical: "/" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-NG" className={`${fraunces.variable} ${inter.variable}`}>
      <body className="bg-page text-ink antialiased">
        <CartProvider brandSlug="marigold-paper-co" currency="NGN">
          <ScrollProgress />
          <Header />
          {children}
          <Footer />
          <CartFlow />
          <CookieConsent variant="floating" privacyHref="/privacy" />
          <Vignette color="#3B2418" strength={0.14} innerStop={58} />
          <FilmGrain opacity={0.03} baseFrequency={1.1} speed="slow" />
          <EditorBridge />
        </CartProvider>
      </body>
    </html>
  );
}
