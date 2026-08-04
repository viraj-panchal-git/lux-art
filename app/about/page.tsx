import type { Metadata } from "next";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "About",
  description:
    "Lux Layer Interiors — a quiet luxury studio led by Creative Director Trupal Panchal. Craftsmanship, restraint, and timeless spatial design.",
};

export default function AboutPage() {
  return (
    <>
      <div className="pt-16 md:pt-20">
        <About />
      </div>
      <Contact />
      <Footer />
    </>
  );
}
