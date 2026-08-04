export const BRAND_NAME = "Lux Layer Interiors";
export const BRAND_SHORT = "Lux Layer";
export const CONTACT_EMAIL = "luxlayerinteriors@gmail.com";
export const SITE_URL = "https://luxlayerinteriors.com";

export const CREATIVE_DIRECTOR = {
  name: "Trupal Panchal",
  title: "Creative Director",
} as const;

export const OFFICE = {
  region: "Based in India",
  serving: "Serving clients across the nation",
} as const;

export const WHATSAPP = {
  phone: "919714646592",
} as const;

export const NAV_LINKS = [
  { label: "Work", href: "/projects" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export function buildWhatsAppUrl(data: {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  message: string;
}): string {
  const text = `New Consultation Request:
Name: ${data.name}
Email: ${data.email}
Phone: ${data.phone}
Project Type: ${data.projectType}
Message: ${data.message}`;

  return `https://wa.me/${WHATSAPP.phone}?text=${encodeURIComponent(text)}`;
}
