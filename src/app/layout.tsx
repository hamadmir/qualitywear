import { SITE_URL } from "@/lib/site";
import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#0B0B0B",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  openGraph: {
    type: "website",
    siteName: "Quality Wear",
    locale: "en_PK",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Quality Wear, menswear from Sialkot, Pakistan" }],
  },
  twitter: { card: "summary_large_image", images: ["/og-image.png"] },
  keywords: [
    "Quality Wear",
    "men's clothing Pakistan",
    "menswear Sialkot",
    "clothing store Sialkot",
    "men's shirts",
    "jeans for men",
    "polo shirts",
    "jackets for men",
    "hoodies",
    "sweaters",
  ],
  authors: [{ name: "Quality Wear" }],
  creator: "Quality Wear",
  publisher: "Quality Wear",
  category: "shopping",
  formatDetection: { telephone: true, address: true, email: true },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } }
    : {}),
  applicationName: "Quality Wear",
  appleWebApp: { capable: true, title: "Quality Wear", statusBarStyle: "black-translucent" },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: ["/favicon-48.png"],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  title: {
    default: "Quality Wear | Men's Clothing",
    template: "%s | Quality Wear",
  },
  description:
    "Quality Wear: premium men's shirts, jeans, polos and jackets. Nationwide delivery across Pakistan.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Instrument+Serif:ital@0;1&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
