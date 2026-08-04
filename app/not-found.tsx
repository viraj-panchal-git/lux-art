import Link from "next/link";
import { Footer } from "@/components/sections/Footer";

export default function NotFound() {
  return (
    <>
      <section className="flex min-h-[80svh] items-center justify-center bg-background page-gutter pt-24">
        <div className="max-w-xl text-center">
          <p className="luxury-eyebrow text-muted">404</p>
          <h1 className="luxury-heading mt-5 text-4xl text-foreground md:text-5xl">
            Page not found
          </h1>
          <p className="luxury-body mt-6 text-sm text-secondary">
            This page does not exist — or has moved.
          </p>
          <Link
            href="/"
            className="mt-10 inline-block border border-border px-9 py-4 text-[11px] uppercase tracking-[0.22em] text-foreground transition-colors duration-700 hover:border-champagne hover:text-champagne"
          >
            Return Home
          </Link>
        </div>
      </section>
      <Footer />
    </>
  );
}
