import Link from "next/link";
import { BrandLogo } from "@/components/ui/BrandLogo";
import {
  BRAND_NAME,
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CREATIVE_DIRECTOR,
  FOOTER_LINKS,
  OFFICE,
  WHATSAPP,
} from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-border bg-charcoal text-ivory">
      <div className="page-gutter w-full py-12 md:py-16">
        <div className="grid w-full gap-12 lg:grid-cols-[1.6fr_1fr_1fr_1.2fr] lg:gap-16 xl:gap-24">
          <div>
            <BrandLogo size="footer" light className="text-ivory" />
            <p className="luxury-body mt-6 max-w-md text-sm text-stone">
              Luxury turnkey interior design & execution — from Ahmedabad to every
              corner of India.
            </p>
            <p className="mt-6 text-sm text-stone">
              {CREATIVE_DIRECTOR.name}
              <span className="mx-2 text-champagne">·</span>
              {CREATIVE_DIRECTOR.title}
            </p>
          </div>

          <div>
            <p className="luxury-eyebrow text-champagne">Explore</p>
            <ul className="mt-5 space-y-3">
              {FOOTER_LINKS.explore.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-stone transition-colors hover:text-ivory"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="luxury-eyebrow text-champagne">Company</p>
            <ul className="mt-5 space-y-3">
              {FOOTER_LINKS.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-stone transition-colors hover:text-ivory"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="luxury-eyebrow text-champagne">Contact</p>
            <ul className="mt-5 space-y-3 text-sm text-stone">
              <li>
                <a href={`tel:${CONTACT_PHONE}`} className="hover:text-ivory">
                  {CONTACT_PHONE}
                </a>
              </li>
              <li>
                <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-ivory">
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${WHATSAPP.phone}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-ivory"
                >
                  WhatsApp
                </a>
              </li>
              <li className="pt-2">{OFFICE.region}</li>
              <li>{OFFICE.hours}</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 md:flex-row md:items-center md:justify-between">
          <p className="text-[11px] tracking-[0.15em] text-stone">
            © {new Date().getFullYear()} {BRAND_NAME}. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-5">
            {FOOTER_LINKS.legal.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[11px] tracking-[0.15em] text-stone hover:text-ivory"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/login"
              className="text-[11px] tracking-[0.15em] text-stone hover:text-ivory"
            >
              Client Login
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
