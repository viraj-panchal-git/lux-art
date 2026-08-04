import Link from "next/link";
import { BrandLogo } from "@/components/ui/BrandLogo";
import {
  BRAND_NAME,
  CONTACT_EMAIL,
  CREATIVE_DIRECTOR,
  NAV_LINKS,
  SITE_URL,
  WHATSAPP,
} from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-border bg-section">
      <div className="page-gutter w-full py-12 md:py-16">
        <div className="flex flex-col items-center text-center">
          <BrandLogo size="footer" className="object-center" />
          <p className="luxury-body mx-auto mt-5 max-w-md text-sm text-secondary">
            Timeless interiors where architecture, materials, and light come together
            beautifully.
          </p>
        </div>

        <div className="luxury-divider mt-10" />

        <div className="mt-10 grid grid-cols-1 gap-10 text-center sm:grid-cols-3 sm:gap-8 sm:text-left">
          <div>
            <p className="luxury-eyebrow text-muted">Studio</p>
            <div className="mt-4">
              <p className="text-sm text-foreground">{CREATIVE_DIRECTOR.name}</p>
              <p className="luxury-eyebrow mt-2 text-muted">{CREATIVE_DIRECTOR.title}</p>
            </div>
            <p className="mt-4 text-sm text-muted">India · Nationwide</p>
          </div>

          <nav aria-label="Footer">
            <p className="luxury-eyebrow text-muted">Navigate</p>
            <ul className="mt-4 flex flex-col items-center gap-2.5 sm:items-start">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-secondary transition-colors duration-500 hover:text-champagne"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="luxury-eyebrow text-muted">Contact</p>
            <div className="mt-4 space-y-2.5">
              <a
                href={`https://wa.me/${WHATSAPP.phone}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-sm text-secondary transition-colors duration-500 hover:text-champagne"
              >
                +91 {WHATSAPP.phone.slice(2)}
              </a>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="block text-sm text-secondary transition-colors duration-500 hover:text-champagne"
              >
                {CONTACT_EMAIL}
              </a>
            </div>
          </div>
        </div>

        <div className="luxury-divider mt-10" />

        <div className="mt-6 flex flex-col items-center gap-2 text-center md:flex-row md:justify-between md:text-left">
          <p className="text-[11px] tracking-[0.15em] text-muted">
            © {new Date().getFullYear()} {BRAND_NAME}
          </p>
          <p className="text-[11px] tracking-[0.15em] text-muted">
            {SITE_URL.replace("https://", "")}
          </p>
        </div>
      </div>
    </footer>
  );
}
