import type { Metadata } from "next";
import { Footer } from "@/components/sections/Footer";
import { Services } from "@/components/sections/Services";
import { Contact } from "@/components/sections/Contact";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Luxury interior design, bespoke furniture, custom manufacturing, and architectural spatial design by Lux Layer Interiors.",
};

export default function ServicesPage() {
  return (
    <>
      <div className="bg-layer pt-24 md:pt-28">
        <Services showCta={false} />
      </div>
      <Contact />
      <Footer />
    </>
  );
}
