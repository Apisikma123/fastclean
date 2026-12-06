import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/data/site";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const canonicalUrl = `${SITE_CONFIG.siteUrl}/`;
const ogImageUrl = `${SITE_CONFIG.siteUrl}/og-fastclean.png`;
const seoTitle = "FASTCLEAN | Jasa Cleaning Service Profesional Semarang";
const seoDescription =
  "Jasa cleaning service Semarang mulai Rp100.000 untuk rumah, kontrakan, kamar kost, kantor, ruko, apartemen, kamar mandi, dan tandon air.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: seoTitle,
    template: "%s | FASTCLEAN",
  },
  description: seoDescription,
  keywords: [
    "Jasa Cleaning Service Semarang",
    "Jasa Bersih Rumah Semarang",
    "Cleaning Service Kost Semarang",
    "Jasa Bersih Apartemen Semarang",
    "Jasa Cleaning Kamar Mandi Semarang",
    "Cleaning Service Kantor Semarang",
    "Jasa Bersih Tandon Air Semarang",
    "Fastclean Semarang",
  ],
  authors: [{ name: SITE_CONFIG.brandName, url: canonicalUrl }],
  creator: SITE_CONFIG.brandName,
  publisher: SITE_CONFIG.brandName,
  alternates: {
    canonical: canonicalUrl,
  },
  icons: {
    icon: [{ url: "/brand/favicon.svg", type: "image/svg+xml" }],
    shortcut: ["/brand/favicon.svg"],
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: canonicalUrl,
    siteName: SITE_CONFIG.brandName,
    title: seoTitle,
    description: seoDescription,
    images: [
      {
        url: ogImageUrl,
        secureUrl: ogImageUrl,
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "FASTCLEAN - Jasa Cleaning Service Profesional Semarang",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: seoTitle,
    description: seoDescription,
    images: [
      {
        url: ogImageUrl,
        alt: "FASTCLEAN - Jasa Cleaning Service Profesional Semarang",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#fafcfc",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${plusJakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-surface text-ink selection:bg-brand-soft selection:text-ink">
        {children}
      </body>
    </html>
  );
}
