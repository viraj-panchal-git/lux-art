import { createMetadata } from "@/lib/seo";
import { SimplePageShell } from "@/components/layout/SimplePageShell";
import { Section } from "@/components/layout/MarketingBlocks";

export const metadata = createMetadata({
  title: "Privacy Policy",
  description: "How LuxLayer handles personal information.",
  path: "/privacy",
});

export default function Page() {
  return (
    <SimplePageShell>
      <Section eyebrow="Legal" title="Privacy Policy">
        <p>
          LuxLayer Interiors collects the details you submit to respond to
          consultation requests and manage projects. We do not sell personal
          information. Trusted providers may host our website, communication, and
          project records. To request access, correction, or deletion, email
          luxlayerinteriors@gmail.com.
        </p>
      </Section>
    </SimplePageShell>
  );
}
