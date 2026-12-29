import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = "https://www.foodlink.store";
const businessName = "Food Link";
const businessDescription =
  "Food Link is a family-owned wholesale rice and grocery business based in Akbari Mandi, Lahore, Pakistan. Explore basmati rice varieties and everyday grocery essentials.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Food Link | Wholesale Rice & Grocery Supplier in Lahore",
    template: "%s | Food Link",
  },
  description: businessDescription,
  applicationName: businessName,
  category: "food",
  keywords: [
    "wholesale rice supplier Lahore",
    "basmati rice wholesale Lahore",
    "rice wholesaler Akbari Mandi",
    "wholesale grocery Lahore",
    "1121 Kainat basmati rice",
    "Super Kernal rice",
    "Super Basmati rice",
    "bulk rice supplier Pakistan",
    "Food Link Lahore",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: businessName,
    title: "Food Link | Wholesale Rice & Grocery Supplier in Lahore",
    description: businessDescription,
    locale: "en_PK",
  },
  twitter: {
    card: "summary_large_image",
    title: "Food Link | Wholesale Rice & Grocery Supplier in Lahore",
    description: businessDescription,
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
  icons: {
    icon: "/foodlink-favicon.svg",
    apple: "/apple-icon.png",
  },
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#f4c62b",
  userScalable: true,
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "GroceryStore",
  "@id": `${siteUrl}/#business`,
  name: businessName,
  url: siteUrl,
  description: businessDescription,
  telephone: "+92-308-4844664",
  address: {
    "@type": "PostalAddress",
    streetAddress: "H#1400, Gur Mandi, Akbari Mandi, Near Delhi Gate",
    addressLocality: "Lahore",
    addressRegion: "Punjab",
    addressCountry: "PK",
  },
  areaServed: {
    "@type": "City",
    name: "Lahore",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-PK" className="bg-background">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
