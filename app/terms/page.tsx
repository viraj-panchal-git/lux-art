import { createMetadata } from "@/lib/seo";
import { SimplePageShell } from "@/components/layout/SimplePageShell";
import { Section } from "@/components/layout/MarketingBlocks";

export const metadata = createMetadata({
  title: "Terms of Service",
  description: "Terms governing LuxLayer website and consultations.",
  path: "/terms",
});

export default function Page() {
  return (
    <SimplePageShell>
      <Section eyebrow="Legal" title="Terms of Service">
        <p>
          Website content belongs to LuxLayer Interiors. A consultation, concept,
          or recommendation is not a project commitment. Scope, materials,
          timeline, payment milestones, warranty, and changes are governed by the
          written agreement for your project. Indian law applies.
        </p>
      </Section>
    </SimplePageShell>
  );
}
