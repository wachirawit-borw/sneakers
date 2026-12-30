import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: "ZURFRK — Step into Style",
  description: "A footwear brand website concept. Explore a curated visual collection and a playful digital identity.",
  openGraph: {
    title: "ZURFRK — Step into Style",
    description: "A concept footwear showcase exploring movement, character and personal style.",
    images: siteUrl ? [{ url: "/picture/hero-poster.webp", width: 1280, height: 720, alt: "The purple ZURFRK mascot outside the storefront" }] : undefined,
    type: "website",
  },
  icons: { icon: "/picture/favicon.ico" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
