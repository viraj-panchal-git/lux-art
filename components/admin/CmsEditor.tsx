import { notFound, redirect } from "next/navigation";
import { DeleteForm } from "@/components/admin/DeleteForm";
import { CmsForm, BlogFields, CollectionFields, FaqFields, MaterialFields, ProjectFields, ServiceFields, TestimonialFields } from "@/components/admin/CmsForms";
import { deleteBlogPost, deleteCollection, deleteFaq, deleteMaterial, deleteProject, deleteService, deleteTestimonial, saveBlogPost, saveCollection, saveFaq, saveMaterial, saveProject, saveService, saveTestimonial } from "@/lib/actions/cms";
import { prisma } from "@/lib/prisma";

export type EditableType = "projects" | "blog" | "materials" | "collections" | "faqs" | "testimonials" | "services";
const meta: Record<EditableType, { singular: string; eyebrow: string; title: string }> = {
  projects: { singular: "project", eyebrow: "Public portfolio", title: "Project" },
  blog: { singular: "post", eyebrow: "Journal", title: "Blog post" },
  materials: { singular: "material", eyebrow: "Specification library", title: "Material" },
  collections: { singular: "collection", eyebrow: "Design system", title: "Collection" },
  faqs: { singular: "FAQ", eyebrow: "Site support", title: "FAQ" },
  testimonials: { singular: "testimonial", eyebrow: "Client voices", title: "Testimonial" },
  services: { singular: "service", eyebrow: "Studio offering", title: "Service" },
};

export async function CmsEditor({ type, id }: { type: EditableType; id?: string }) {
  const item = id ? await getItem(type, id) : undefined;
  if (id && !item) notFound();
  const detail = meta[type];
  async function action(formData: FormData) {
    "use server";
    await save(type, formData);
    redirect(`/admin/${type}`);
  }
  return <section><p className="luxury-eyebrow text-brass">{detail.eyebrow}</p><h1 className="luxury-heading mt-2 text-4xl md:text-5xl">{id ? `Edit ${detail.title}` : `Add new ${detail.singular}`}</h1><CmsForm action={action} cancelHref={`/admin/${type}`} submitLabel={id ? "Save changes" : `Create ${detail.singular}`}><input type="hidden" name="id" value={id || ""} />{fields(type, item)}{id && <div className="border-t border-border pt-6"><DeleteForm action={remove(type, id)} label={`Delete ${detail.singular}`} /></div>}</CmsForm></section>;
}

function fields(type: EditableType, item: any) {
  switch (type) {
    case "projects": return <ProjectFields project={item} />;
    case "blog": return <BlogFields post={item} />;
    case "materials": return <MaterialFields material={item} />;
    case "collections": return <CollectionFields collection={item} />;
    case "faqs": return <FaqFields faq={item} />;
    case "testimonials": return <TestimonialFields testimonial={item} />;
    case "services": return <ServiceFields service={item} />;
  }
}
async function getItem(type: EditableType, id: string): Promise<any> {
  switch (type) {
    case "projects": return prisma.project.findUnique({ where: { id } });
    case "blog": return prisma.blogPost.findUnique({ where: { id } });
    case "materials": return prisma.material.findUnique({ where: { id } });
    case "collections": return prisma.collection.findUnique({ where: { id } });
    case "faqs": return prisma.faq.findUnique({ where: { id } });
    case "testimonials": return prisma.testimonial.findUnique({ where: { id } });
    case "services": return prisma.service.findUnique({ where: { id } });
  }
}
function save(type: EditableType, formData: FormData) {
  switch (type) {
    case "projects": return saveProject(formData);
    case "blog": return saveBlogPost(formData);
    case "materials": return saveMaterial(formData);
    case "collections": return saveCollection(formData);
    case "faqs": return saveFaq(formData);
    case "testimonials": return saveTestimonial(formData);
    case "services": return saveService(formData);
  }
}
function remove(type: EditableType, id: string) {
  switch (type) {
    case "projects": return deleteProject.bind(null, id);
    case "blog": return deleteBlogPost.bind(null, id);
    case "materials": return deleteMaterial.bind(null, id);
    case "collections": return deleteCollection.bind(null, id);
    case "faqs": return deleteFaq.bind(null, id);
    case "testimonials": return deleteTestimonial.bind(null, id);
    case "services": return deleteService.bind(null, id);
  }
}
