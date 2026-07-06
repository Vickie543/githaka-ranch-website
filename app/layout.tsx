import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/lib/utils";
import FloatingButtons from "@/components/FloatingButtons";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  weight: ["500", "600", "700", "900"],
  style: ["normal", "italic"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: `${SITE_CONFIG.name} | ${SITE_CONFIG.tagline}`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description:
    "Githaka Ranch supplies premium Sahiwal cattle, dairy cows, Girolando heifers, Doper sheep, and Boer goats with nationwide delivery across Kenya. Based in Naromoru, Nyeri County. Call or WhatsApp 0785 502 321.",
  keywords: [
    "livestock for sale Kenya",
    "Sahiwal cattle Kenya",
    "dairy cows for sale",
    "Boer goats Kenya",
    "Doper sheep Kenya",
    "Girolando heifers",
    "Githaka Ranch",
    "livestock farm Kenya",
    "livestock farm Naromoru",
    "livestock farm Nyeri County",
  ],
  authors: [{ name: SITE_CONFIG.name }],
  creator: SITE_CONFIG.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_KE",
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    title: `${SITE_CONFIG.name} | ${SITE_CONFIG.tagline}`,
    description:
      "Premium Sahiwal cattle, dairy cows, Girolando heifers, Doper sheep, and Boer goats with nationwide delivery across Kenya. Based in Naromoru, Nyeri County.",
    images: [
      {
        url: "/images/logo.jpg",
        width: 1200,
        height: 1200,
        alt: SITE_CONFIG.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} | ${SITE_CONFIG.tagline}`,
    description:
      "Premium livestock for Kenyan farmers. Healthy Sahiwal cattle, dairy cows, Girolando heifers, Doper sheep, and Boer goats.",
    images: ["/images/logo.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "Farm"],
  name: SITE_CONFIG.name,
  description:
    "Githaka Ranch supplies premium Sahiwal cattle, dairy cows, Girolando heifers, Doper sheep, and Boer goats with nationwide delivery across Kenya.",
  telephone: SITE_CONFIG.phoneE164,
  url: SITE_CONFIG.url,
  image: `${SITE_CONFIG.url}/images/logo.jpg`,
  foundingDate: String(SITE_CONFIG.established),
  address: {
    "@type": "PostalAddress",
    addressLocality: SITE_CONFIG.location.town,
    addressRegion: SITE_CONFIG.location.county,
    addressCountry: SITE_CONFIG.location.countryCode,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: SITE_CONFIG.location.latitude,
    longitude: SITE_CONFIG.location.longitude,
  },
  areaServed: "KE",
  priceRange: "KSh 5,000 - KSh 200,000",
  sameAs: [`https://wa.me/${SITE_CONFIG.whatsappNumber}`],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        {children}
        <FloatingButtons />
      </body>
    </html>
  );
}
