"use client";

import { FadeIn } from "@/components/animations/FadeIn";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { CONTACT_EMAIL, CONTACT_PHONE, OFFICE } from "@/lib/constants";

export function Contact() {
  return (
    <section id="contact" className="section-pad bg-surface">
      <div className="page-gutter mx-auto grid max-w-[1600px] gap-12 lg:grid-cols-[.8fr_1.2fr]">
        <FadeIn>
          <p className="luxury-eyebrow text-champagne">Contact</p>
          <h2 className="luxury-heading mt-4 text-4xl text-foreground md:text-6xl">Begin the conversation.</h2>
          <p className="luxury-body mt-6 max-w-md text-muted">Tell us about your property and ambition. A member of our studio will respond within one business day.</p>
          <div className="mt-10 space-y-5 border-t border-border pt-7">
            <div><p className="luxury-eyebrow text-muted">Studio</p><p className="luxury-body mt-2 text-foreground">{OFFICE.region}</p><p className="luxury-body text-muted">{OFFICE.serving}</p></div>
            <a href={`tel:${CONTACT_PHONE.replace(/\s/g, "")}`} className="block luxury-body text-foreground hover:text-champagne">{CONTACT_PHONE}</a>
            <a href={`mailto:${CONTACT_EMAIL}`} className="block luxury-body text-foreground hover:text-champagne">{CONTACT_EMAIL}</a>
          </div>
        </FadeIn>
        <FadeIn delay={0.12}><EnquiryForm compact /></FadeIn>
      </div>
    </section>
  );
}
