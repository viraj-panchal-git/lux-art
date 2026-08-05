import { createMetadata } from "@/lib/seo";
import { SimplePageShell } from "@/components/layout/SimplePageShell";
import { Section } from "@/components/layout/MarketingBlocks";

export const metadata = createMetadata({
  title: "Refund Policy",
  description: "LuxLayer project payment and refund policy.",
  path: "/refund-policy",
});

export default function Page() {
  return (
    <SimplePageShell>
      <Section eyebrow="Legal" title="Refund Policy">
        <p>
          LuxLayer projects involve bespoke design, made-to-order materials,
          fabrication, and reserved craft capacity. Refunds are assessed against
          the signed agreement and completed work. Design, approved drawings,
          procured materials, fabrication, site work, and third-party commitments
          may be non-refundable once incurred. Contact luxlayerinteriors@gmail.com
          with your project reference for a review.
        </p>
      </Section>
    </SimplePageShell>
  );
}
