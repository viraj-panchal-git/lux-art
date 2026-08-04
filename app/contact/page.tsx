import type { Metadata } from "next";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Begin a conversation with Lux Layer Interiors. Request a private consultation for your residence, estate, or hospitality project.",
};

export default function ContactPage() {
  return (
    <>
      <div className="pt-16 md:pt-20">
        <Contact />
      </div>
      <Footer />
    </>
  );
}
