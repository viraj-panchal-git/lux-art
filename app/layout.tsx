import type { Metadata } from "next";
import { Cormorant_Garamond, Instrument_Sans } from "next/font/google";
import { HideDevUI } from "@/components/dev/HideDevUI";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { Header } from "@/components/ui/Header";
import { PageLoader } from "@/components/ui/PageLoader";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { BRAND_NAME, SITE_URL } from "@/lib/constants";
import { IMAGES } from "@/lib/data";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-cormorant",
  display: "swap",
});

const instrument = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-instrument",
  display: "swap",
});

const description =
  "Lux Layer Interiors — a quiet luxury interior design and bespoke furniture studio. Timeless spaces where architecture, materials, and light come together beautifully.";

export const metadata: Metadata = {
  title: {
    default: `${BRAND_NAME} | Spaces Designed to Be Remembered`,
    template: `%s | ${BRAND_NAME}`,
  },
  description,
  keywords: [
    "luxury interior design",
    "bespoke furniture",
    "quiet luxury interiors",
    "architectural interior design",
    "Lux Layer Interiors",
    "India interior design studio",
  ],
  authors: [{ name: BRAND_NAME }],
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: SITE_URL,
  },
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png", sizes: "32x32" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-icon.png", type: "image/png", sizes: "180x180" }],
  },
  openGraph: {
    title: `${BRAND_NAME} | Spaces Designed to Be Remembered`,
    description,
    url: SITE_URL,
    siteName: BRAND_NAME,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: IMAGES.og,
        width: 2000,
        height: 1333,
        alt: "Lux Layer Interiors luxury living space",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${instrument.variable}`}>
      <body className="overflow-x-hidden antialiased">
        <HideDevUI />
        <SmoothScroll />
        <PageLoader />
        <CustomCursor />
        <Header />
        <main id="main">{children}</main>
        <WhatsAppButton />
      </body>
    </html>
  );
}
