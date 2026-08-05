import { Footer } from "@/components/sections/Footer";
import { Faq } from "@/components/sections/Faq";
import { PageEnquiry } from "@/components/layout/PageChrome";
import { getFaqs } from "@/lib/content";

export async function SimplePageShell({
  children,
  showFaqs = false,
}: {
  children: React.ReactNode;
  showFaqs?: boolean;
}) {
  const faqs = showFaqs ? await getFaqs() : [];
  return (
    <>
      {children}
      {showFaqs && <Faq faqs={faqs} />}
      <PageEnquiry />
      <Footer />
    </>
  );
}
