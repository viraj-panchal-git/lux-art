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

  return (
    <motion.header
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 right-0 left-0 z-50 transition-colors duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        scrolled || open ? "border-b border-border bg-background/95" : "bg-transparent"
      }`}
    >
      <div className="page-gutter mx-auto grid h-16 w-full grid-cols-[1fr_auto_1fr] items-center md:h-[4.25rem]">
        <Link
          href="/"
          className="justify-self-start transition-opacity duration-500 hover:opacity-80"
          onClick={() => setOpen(false)}
          aria-label="Lux Layer Interiors home"
        >
          <BrandLogo size="nav" />
        </Link>

        <nav
          className="hidden items-center gap-10 justify-self-center md:flex lg:gap-12"
          aria-label="Primary"
        >
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`luxury-eyebrow transition-colors duration-500 ${
                  active
                    ? "text-champagne"
                    : "text-muted hover:text-foreground"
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
            className="luxury-eyebrow hidden text-secondary transition-colors duration-500 hover:text-champagne sm:block"
          >
            Inquire
          </Link>

          <button
            type="button"
            className="flex flex-col gap-1.5 md:hidden"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span
              className={`block h-px w-6 bg-foreground transition-transform duration-500 ${
                open ? "translate-y-[3.5px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-px w-6 bg-foreground transition-transform duration-500 ${
                open ? "-translate-y-[3.5px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {open && (
        <nav
          className="border-t border-border bg-background page-gutter py-8 md:hidden"
          aria-label="Mobile"
        >
          <ul className="flex flex-col gap-5">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="luxury-heading text-2xl text-foreground"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/contact"
                className="luxury-eyebrow text-secondary hover:text-champagne"
                onClick={() => setOpen(false)}
              >
                Inquire
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </motion.header>
  );
}
