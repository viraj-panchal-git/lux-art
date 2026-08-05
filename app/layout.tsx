import type { Metadata } from "next";
import { Cormorant_Garamond, Instrument_Sans } from "next/font/google";
import { HideDevUI } from "@/components/dev/HideDevUI";
import { AuthProvider } from "@/components/providers/AuthProvider";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { Header } from "@/components/ui/Header";
import { PageLoader } from "@/components/ui/PageLoader";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { BRAND_NAME, OFFICE, SITE_URL } from "@/lib/constants";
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

const description = `LuxLayer Interiors — luxury turnkey interior design & execution from ${OFFICE.city}, Gujarat. Residential, commercial & corporate interiors across India. Directed by Trupal Panchal.`;

export const metadata: Metadata = {
  title: {
    default: `${BRAND_NAME} | Luxury Turnkey Interiors · Ahmedabad`,
    template: `%s | ${BRAND_NAME}`,
  },
  description,
  keywords: [
    "luxury interior design Ahmedabad",
    "turnkey interiors Gujarat",
    "villa interior designer India",
    "corporate office interiors Ahmedabad",
    "LuxLayer Interiors",
    "Trupal Panchal",
    "premium interior design PAN India",
  ],
  authors: [{ name: BRAND_NAME }],
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: SITE_URL },
  openGraph: {
    title: `${BRAND_NAME} | Luxury Turnkey Interiors`,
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
        alt: "LuxLayer Interiors luxury living space",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND_NAME} | Luxury Turnkey Interiors`,
    description,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" className={`${cormorant.variable} ${instrument.variable}`}>
      <body className="overflow-x-hidden antialiased">
        <AuthProvider>
          <HideDevUI />
          <SmoothScroll />
          <PageLoader />
          <CustomCursor />
          <Header />
          <main id="main">{children}</main>
          <WhatsAppButton />
        </AuthProvider>
      </body>
    </html>
  );
}
