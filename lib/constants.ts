export const BRAND_NAME = "LuxLayer Interiors";
export const BRAND_SHORT = "LuxLayer";
export const CONTACT_EMAIL = "luxlayerinteriors@gmail.com";
export const CONTACT_PHONE = "+91 9714646592";
export const CONTACT_PHONE_RAW = "919714646592";
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://luxlayerinteriors.com";

export const CREATIVE_DIRECTOR = {
  name: "Mr. Trupal Panchal",
  shortName: "Trupal Panchal",
  title: "Director",
} as const;

export const OFFICE = {
  city: "Ahmedabad",
  state: "Gujarat",
  country: "India",
  region: "Ahmedabad, Gujarat, India",
  serving: "Serving clients PAN India",
  hours: "Monday – Saturday, 10:00 AM – 7:00 PM IST",
} as const;

export const WHATSAPP = {
  phone: CONTACT_PHONE_RAW,
} as const;

export const NAV_LINKS = [
  { label: "Work", href: "/portfolio" },
  { label: "Services", href: "/services" },
  { label: "Collections", href: "/collections" },
  { label: "About", href: "/about" },
  { label: "Process", href: "/process" },
] as const;

export const FOOTER_LINKS = {
  explore: [
    { label: "3D Space Planner", href: "/planner" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Residential", href: "/services#residential" },
    { label: "Commercial", href: "/services#commercial" },
    { label: "Collections", href: "/collections" },
    { label: "Materials", href: "/materials" },
  ],
  company: [
    { label: "About", href: "/about" },
    { label: "Why LuxLayer", href: "/why-luxlayer" },
    { label: "Our Process", href: "/process" },
    { label: "Warranty", href: "/warranty" },
    { label: "Blog", href: "/blog" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Refund Policy", href: "/refund-policy" },
  ],
} as const;

export const TRUST_BADGES = [
  { label: "Premium Branded Materials", detail: "CenturyPly, Hettich, Hafele & more" },
  { label: "Written Warranty", detail: "Digital warranty on every execution" },
  { label: "Transparent Pricing", detail: "Clear scope. No surprises." },
  { label: "Dedicated Project Manager", detail: "One point of contact throughout" },
  { label: "EMI Available", detail: "Flexible payment options" },
  { label: "On-Time Delivery", detail: "Committed timelines, tracked weekly" },
] as const;

export const STATS = [
  { value: "150+", label: "Quality Checks" },
  { value: "PAN India", label: "Service Coverage" },
  { value: "5", label: "Luxury Collections" },
  { value: "1", label: "Dedicated Project Manager" },
] as const;

export function buildWhatsAppUrl(data: {
  name?: string;
  email?: string;
  phone?: string;
  city?: string;
  propertyType?: string;
  projectType?: string;
  budget?: string;
  preferredCollection?: string;
  message?: string;
}): string {
  const lines = [
    "New Consultation Request — LuxLayer Interiors",
    "",
    data.name ? `Name: ${data.name}` : null,
    data.phone ? `Phone: ${data.phone}` : null,
    data.email ? `Email: ${data.email}` : null,
    data.city ? `City: ${data.city}` : null,
    data.propertyType ? `Property Type: ${data.propertyType}` : null,
    data.projectType ? `Project Type: ${data.projectType}` : null,
    data.budget ? `Budget: ${data.budget}` : null,
    data.preferredCollection
      ? `Preferred Collection: ${data.preferredCollection}`
      : null,
    data.message ? `Message: ${data.message}` : null,
  ].filter(Boolean) as string[];

  return `https://wa.me/${WHATSAPP.phone}?text=${encodeURIComponent(lines.join("\n"))}`;
}
