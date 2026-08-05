import { notFound } from "next/navigation";
import { CmsEditor, type EditableType } from "@/components/admin/CmsEditor";

const types: EditableType[] = ["projects", "blog", "materials", "collections", "faqs", "testimonials", "services"];

export default async function NewCmsPage({ params }: { params: Promise<{ type: string }> }) {
  const { type } = await params;
  if (!types.includes(type as EditableType)) notFound();
  return <CmsEditor type={type as EditableType} />;
}
