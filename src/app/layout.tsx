import type { Metadata } from "next";
import { Inter, Playfair_Display, Cormorant_Garamond, Noto_Serif_Devanagari, Noto_Serif_TC } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { siteConfig } from "@/data/site-config";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", display: "swap" });
const cormorant = Cormorant_Garamond({ weight: ["400", "500", "600", "700"], subsets: ["latin"], variable: "--font-cormorant", display: "swap" });
const devanagari = Noto_Serif_Devanagari({ subsets: ["devanagari"], variable: "--font-devanagari", display: "swap" });
const notoTC = Noto_Serif_TC({ weight: ["400", "500", "700"], subsets: ["latin"], variable: "--font-noto-tc", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://shanghai-chinese-cuisine.vercel.app"),
  title: {
    default: `${siteConfig.name} — Vile Parle East, Mumbai`,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "Chinese restaurant Vile Parle",
    "Indo-Chinese Mumbai",
    "Shanghai Chinese Cuisine",
    "No MSG Chinese food Mumbai",
    "Vile Parle East restaurants",
    "Hakka noodles Mumbai",
  ],
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.description,
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} ${cormorant.variable} ${devanagari.variable} ${notoTC.variable}`}>
      <body className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
