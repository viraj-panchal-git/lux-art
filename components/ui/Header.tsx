"use client";

import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { NAV_LINKS } from "@/lib/constants";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  const pathname = usePathname();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 40);
  });

  const isHome = pathname === "/";
  const isPortal =
    pathname.startsWith("/admin") ||
    pathname.startsWith("/dashboard") ||
    pathname.startsWith("/login");

  if (isPortal) return null;

  return (
    <motion.header
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 right-0 left-0 z-50 transition-colors duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        scrolled || open || !isHome
          ? "border-b border-border bg-background/95 backdrop-blur-sm"
          : "bg-transparent"
      }`}
    >
      <div className="page-gutter mx-auto grid h-16 w-full max-w-[1600px] grid-cols-[1fr_auto_1fr] items-center md:h-[4.5rem]">
        <Link
          href="/"
          className="justify-self-start transition-opacity duration-500 hover:opacity-70"
          onClick={() => setOpen(false)}
          aria-label="LuxLayer Interiors home"
        >
          <BrandLogo size="nav" />
        </Link>

        <nav
          className="hidden items-center gap-9 justify-self-center lg:flex xl:gap-11"
          aria-label="Primary"
        >
          {NAV_LINKS.map((link) => {
            const active =
              pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`luxury-eyebrow transition-colors duration-500 ${
                  active
                    ? "text-champagne"
                    : scrolled || !isHome
                      ? "text-muted hover:text-foreground"
                      : "text-ivory/80 hover:text-ivory"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center justify-self-end gap-6">
          <Link
            href="/contact"
            className={`luxury-eyebrow hidden transition-colors duration-500 sm:block ${
              scrolled || !isHome
                ? "text-charcoal hover:text-champagne"
                : "text-ivory hover:text-champagne"
            }`}
          >
            Book Consultation
          </Link>

          <button
            type="button"
            className="flex flex-col gap-1.5 lg:hidden"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span
              className={`block h-px w-6 transition-transform duration-500 ${
                scrolled || open || !isHome ? "bg-foreground" : "bg-ivory"
              } ${open ? "translate-y-[3.5px] rotate-45" : ""}`}
            />
            <span
              className={`block h-px w-6 transition-transform duration-500 ${
                scrolled || open || !isHome ? "bg-foreground" : "bg-ivory"
              } ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`}
            />
          </button>
        </div>
      </div>

      {open && (
        <nav
          className="border-t border-border bg-background page-gutter py-10 lg:hidden"
          aria-label="Mobile"
        >
          <ul className="flex flex-col gap-5">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="luxury-heading text-3xl text-foreground"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="pt-4">
              <Link
                href="/contact"
                className="luxury-eyebrow text-champagne"
                onClick={() => setOpen(false)}
              >
                Book Consultation
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </motion.header>
  );
}
