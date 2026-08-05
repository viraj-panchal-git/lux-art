import { notFound } from "next/navigation";
import { CmsEditor, type EditableType } from "@/components/admin/CmsEditor";

const types: EditableType[] = ["projects", "blog", "materials", "collections", "faqs", "testimonials", "services"];

export default async function EditCmsPage({ params }: { params: Promise<{ type: string; id: string }> }) {
  const { type, id } = await params;
  if (!types.includes(type as EditableType)) notFound();
  return <CmsEditor type={type as EditableType} id={id} />;
}
