import type { Metadata, Viewport } from "next";
import { SITE_CONFIG } from "@/data/site-data";
import "./globals.css";

// Update metadataBase to your live domain before deploying
const SITE_URL = "https://vishaldigitalprint.in";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B192C",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title:
    "Vishal Digital Print — Architectural Plan Printing, CAD, Digital & Eco Printing",
  description:
    "Professional architectural plan printing (A0 to A4, colour & B&W), CAD plotting, Xerox, colour laser printing, ammonia prints, lamination, spiral & thesis binding, stamp making, flex banners, vinyl, canvas & standees.",
  keywords: [
    "Vishal Digital Print",
    "architectural plan printing",
    "CAD printing",
    "house plan printing",
    "engineering drawing plotter",
    "A0 A1 A2 A3 A4 printing",
    "ammonia printing",
    "xerox and photocopy",
    "colour laser printing",
    "thesis binding",
    "spiral binding",
    "stamp making",
    "flex banner printing",
    "vinyl printing",
    "roll up standees",
    "backlit printing",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Vishal Digital Print — Your Plans. Printed to Perfection.",
    description:
      "Architectural plan printing (A0–A4), digital laser printing, binding, stamps, and wide-format eco-solvent signage under one roof.",
    url: SITE_URL,
    type: "website",
    locale: "en_IN",
    siteName: SITE_CONFIG.brandName,
    images: [
      {
        url: "/images/hero-plotter.webp",
        width: 1200,
        height: 675,
        alt: "Vishal Digital Print large-format architectural plotter printing a house floor plan",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vishal Digital Print — Your Plans. Printed to Perfection.",
    description:
      "Precision architectural plan printing, digital press, binding & eco-solvent signage.",
    images: ["/images/hero-plotter.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: SITE_CONFIG.brandName,
  description:
    "Professional architectural plan printing, CAD plotting, digital printing, binding, and wide-format eco-solvent signage service.",
  url: SITE_URL,
  telephone: SITE_CONFIG.phoneDisplay,
  email: SITE_CONFIG.email,
  image: `${SITE_URL}/images/hero-plotter.webp`,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${SITE_CONFIG.addressLine1}, ${SITE_CONFIG.addressLine2}`,
    addressLocality: "Ahmedabad",
    addressRegion: "Gujarat",
    addressCountry: "IN",
  },
  openingHours: "Mo-Sa 09:00-20:30",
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
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-paper antialiased text-navy-900 selection:bg-cmyk-c/20">
        {children}
      </body>
    </html>
  );
}
