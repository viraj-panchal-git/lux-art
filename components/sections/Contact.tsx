"use client";

import { FormEvent, useState } from "react";
import { Reveal } from "@/components/animations/Reveal";
import { ProjectTypeSelect } from "@/components/ui/ProjectTypeSelect";
import {
  buildWhatsAppUrl,
  CONTACT_EMAIL,
  CREATIVE_DIRECTOR,
  OFFICE,
  WHATSAPP,
} from "@/lib/constants";
import { PROJECT_TYPE_GROUPS } from "@/lib/data";

export function Contact() {
  const [isRedirecting, setIsRedirecting] = useState(false);
  const [formKey, setFormKey] = useState(0);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    const data = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      phone: formData.get("phone") as string,
      projectType: formData.get("projectType") as string,
      message: formData.get("message") as string,
    };

    setIsRedirecting(true);

    const url = buildWhatsAppUrl(data);

    window.setTimeout(() => {
      window.open(url, "_blank", "noopener,noreferrer");
      setIsRedirecting(false);
      form.reset();
      setFormKey((k) => k + 1);
    }, 500);
  }

  return (
    <section id="contact" aria-label="Contact" className="section-pad bg-background">
      <div className="page-gutter mx-auto grid w-full grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="luxury-eyebrow text-muted">Contact</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="luxury-heading mt-4 text-3xl text-foreground md:text-4xl lg:text-5xl">
              Begin a
              <br />
              conversation.
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="luxury-body mt-5 max-w-md text-sm text-secondary md:text-base">
              Every extraordinary space begins quietly. Share your vision — we will
              respond personally.
            </p>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="mt-8 space-y-6 border-t border-border pt-8">
              <div>
                <p className="luxury-eyebrow text-muted">Creative Director</p>
                <p className="luxury-heading mt-3 text-xl text-foreground">
                  {CREATIVE_DIRECTOR.name}
                </p>
              </div>
              <div>
                <p className="luxury-eyebrow text-muted">Studio</p>
                <p className="mt-3 text-sm text-secondary">{OFFICE.region}</p>
                <p className="text-sm text-secondary">{OFFICE.serving}</p>
              </div>
              <div className="space-y-3">
                <a
                  href={`https://wa.me/${WHATSAPP.phone}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-sm text-foreground transition-colors duration-500 hover:text-champagne"
                >
                  +91 {WHATSAPP.phone.slice(2)}
                </a>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="block text-sm text-foreground transition-colors duration-500 hover:text-champagne"
                >
                  {CONTACT_EMAIL}
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <Reveal delay={0.1}>
            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              <div>
                <label htmlFor="name" className="luxury-label">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  disabled={isRedirecting}
                  placeholder="Your full name"
                  className="luxury-input disabled:opacity-50"
                />
              </div>
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                <div>
                  <label htmlFor="email" className="luxury-label">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    disabled={isRedirecting}
                    placeholder="you@email.com"
                    className="luxury-input disabled:opacity-50"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="luxury-label">
                    Phone
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    disabled={isRedirecting}
                    placeholder="+91"
                    className="luxury-input disabled:opacity-50"
                  />
                </div>
              </div>
              <div>
                <label id="projectType-label" htmlFor="projectType" className="luxury-label">
                  Project Type
                </label>
                <ProjectTypeSelect
                  key={formKey}
                  id="projectType"
                  labelId="projectType-label"
                  name="projectType"
                  groups={PROJECT_TYPE_GROUPS}
                  required
                  disabled={isRedirecting}
                />
              </div>
              <div>
                <label htmlFor="message" className="luxury-label">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  disabled={isRedirecting}
                  placeholder="Tell us about your vision"
                  className="luxury-input luxury-textarea disabled:opacity-50"
                />
              </div>
              <button
                type="submit"
                disabled={isRedirecting}
                className="mt-4 border border-border bg-transparent px-10 py-4 text-[11px] uppercase tracking-[0.22em] text-foreground transition-colors duration-700 hover:border-champagne hover:text-champagne disabled:cursor-wait disabled:opacity-70"
              >
                {isRedirecting ? "Opening WhatsApp…" : "Request Consultation"}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
