import type { Metadata } from "next";
import { BRAND_NAME, OFFICE, SITE_URL } from "@/lib/constants";

export function createMetadata({
  title,
  description,
  path = "",
  image,
}: {
  title: string;
  description: string;
  path?: string;
  image?: string;
}): Metadata {
  const url = `${SITE_URL}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | ${BRAND_NAME}`,
      description,
      url,
      siteName: BRAND_NAME,
      locale: "en_IN",
      type: "website",
      images: image
        ? [{ url: image, width: 2000, height: 1333, alt: title }]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${BRAND_NAME}`,
      description,
    },
  };
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "InteriorDesigner",
    name: BRAND_NAME,
    url: SITE_URL,
    email: "luxlayerinteriors@gmail.com",
    telephone: "+91-9714646592",
    address: {
      "@type": "PostalAddress",
      addressLocality: OFFICE.city,
      addressRegion: OFFICE.state,
      addressCountry: OFFICE.country,
    },
    areaServed: "IN",
    founder: {
      "@type": "Person",
      name: "Trupal Panchal",
    },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };
}
