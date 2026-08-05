import { notFound } from "next/navigation";
import { CmsList } from "@/components/admin/CmsList";

const types = ["projects", "blog", "materials", "collections", "faqs", "testimonials", "services", "media"] as const;

export default async function DynamicCmsListPage({ params }: { params: Promise<{ type: string }> }) {
  const { type } = await params;
  if (!types.includes(type as (typeof types)[number])) notFound();
  return <CmsList type={type as (typeof types)[number]} />;
}
