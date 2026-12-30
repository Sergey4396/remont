import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Manrope, Onest } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const manrope = Manrope({
  subsets: ["cyrillic", "latin"],
  variable: "--font-manrope",
  display: "swap",
});

const onest = Onest({
  subsets: ["cyrillic", "latin"],
  variable: "--font-onest",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: `%s — ${site.legalName}`,
  },
  description: site.description,
  applicationName: site.legalName,
  keywords: [
    "ремонт квартир Москва",
    "ремонт под ключ",
    "капитальный ремонт",
    "дизайнерский ремонт",
    "косметический ремонт",
    "прораб",
    "смета на ремонт",
    "ремонт новостройки",
  ],
  authors: [{ name: site.legalName }],
  alternates: { canonical: "/" },
  openGraph: {
    title: site.title,
    description: site.description,
    url: "/",
    siteName: site.legalName,
    locale: "ru_RU",
    type: "website",
    images: [
      {
        url: "/images/hero.webp",
        alt: "Интерьер квартиры после ремонта бюро «Ровно»",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: ["/images/hero.webp"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#14171c",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru" className={`${manrope.variable} ${onest.variable}`}>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
