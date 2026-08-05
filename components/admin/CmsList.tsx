import Link from "next/link";
import { AdminPageHeader, AdminField, AdminSubmit } from "@/components/admin/AdminUi";
import { DeleteForm } from "@/components/admin/DeleteForm";
import { deleteBlogPost, deleteCollection, deleteFaq, deleteMaterial, deleteMedia, deleteProject, deleteService, deleteTestimonial, saveMedia } from "@/lib/actions/cms";
import { prisma } from "@/lib/prisma";

type ContentType = "projects" | "blog" | "materials" | "collections" | "faqs" | "testimonials" | "services" | "media";
const config: Record<ContentType, { eyebrow: string; title: string; singular: string }> = {
  projects: { eyebrow: "Public portfolio", title: "Projects", singular: "project" },
  blog: { eyebrow: "Journal", title: "Blog posts", singular: "post" },
  materials: { eyebrow: "Specification library", title: "Materials", singular: "material" },
  collections: { eyebrow: "Design system", title: "Collections", singular: "collection" },
  faqs: { eyebrow: "Site support", title: "FAQs", singular: "FAQ" },
  testimonials: { eyebrow: "Client voices", title: "Testimonials", singular: "testimonial" },
  services: { eyebrow: "Studio offering", title: "Services", singular: "service" },
  media: { eyebrow: "Asset library", title: "Media", singular: "asset" },
};

export async function CmsList({ type }: { type: ContentType }) {
  const details = config[type];
  if (type === "media") return <MediaList />;
  const [items, remove] = await getItems(type);
  return <section><AdminPageHeader eyebrow={details.eyebrow} title={details.title} actionHref={`/admin/${type}/new`} actionLabel={`Add new ${details.singular}`} /><div className="mt-10 divide-y divide-border border-y border-border">{items.map((item: any) => <article key={item.id} className="grid gap-3 py-5 md:grid-cols-[1fr_auto_auto]"><div><p>{item.title || item.name || item.brand || item.question || item.attribution}</p><p className="mt-1 text-sm text-muted">{summary(type, item)}</p></div><span className="text-xs uppercase tracking-[0.16em] text-muted">{item.published === undefined ? (item.featured ? "Featured" : "Standard") : item.published ? "Published" : "Draft"}</span><div className="flex items-center gap-5">{type === "projects" && <Link href={`/portfolio/${item.slug}`} className="text-xs uppercase tracking-[0.16em] text-muted hover:text-brass">View</Link>}<Link href={`/admin/${type}/${item.id}`} className="text-xs uppercase tracking-[0.16em] text-brass hover:underline">Edit</Link><DeleteForm action={remove.bind(null, item.id)} /></div></article>)}{!items.length && <p className="py-6 text-sm text-muted">No {details.title.toLowerCase()} yet.</p>}</div></section>;
}

async function getItems(type: Exclude<ContentType, "media">): Promise<[any[], (id: string) => Promise<void>]> {
  switch (type) {
    case "projects": return [await prisma.project.findMany({ orderBy: { updatedAt: "desc" } }), deleteProject];
    case "blog": return [await prisma.blogPost.findMany({ orderBy: { publishedAt: "desc" } }), deleteBlogPost];
    case "materials": return [await prisma.material.findMany({ orderBy: { order: "asc" } }), deleteMaterial];
    case "collections": return [await prisma.collection.findMany({ orderBy: { order: "asc" } }), deleteCollection];
    case "faqs": return [await prisma.faq.findMany({ orderBy: { order: "asc" } }), deleteFaq];
    case "testimonials": return [await prisma.testimonial.findMany({ orderBy: { order: "asc" } }), deleteTestimonial];
    case "services": return [await prisma.service.findMany({ orderBy: { order: "asc" } }), deleteService];
  }
}

function summary(type: ContentType, item: any) {
  if (type === "projects") return `${item.location} · ${item.category} · ${item.slug}`;
  if (type === "blog") return `${item.category} · ${item.slug}`;
  if (type === "materials") return `${item.category} · ${item.slug}`;
  if (type === "collections" || type === "services") return `${item.category ? `${item.category} · ` : ""}${item.slug}`;
  if (type === "faqs") return item.category;
  return `${item.location || "No location"} · ${item.rating}/5`;
}

async function MediaList() {
  const assets = await prisma.mediaAsset.findMany({ orderBy: { createdAt: "desc" } });
  async function action(formData: FormData) { "use server"; await saveMedia(formData); }
  return <section><AdminPageHeader eyebrow="Asset library" title="Media" /><form action={action} className="mt-8 grid gap-5 border border-border p-6 md:grid-cols-3"><AdminField label="URL" name="url" required /><AdminField label="Alt text" name="alt" /><AdminField label="Folder" name="folder" /><div className="md:col-span-3"><AdminSubmit label="Add media" /></div></form><div className="mt-10 divide-y divide-border border-y border-border">{assets.map((asset) => <article key={asset.id} className="grid gap-3 py-5 md:grid-cols-[1fr_auto]"><div><p>{asset.alt || "Untitled media"}</p><p className="mt-1 break-all text-sm text-muted">{asset.url}</p></div><div className="flex items-center gap-5"><span className="text-xs uppercase tracking-[0.16em] text-muted">{asset.folder || "Root"}</span><DeleteForm action={deleteMedia.bind(null, asset.id)} /></div></article>)}{!assets.length && <p className="py-6 text-sm text-muted">No registered media assets.</p>}</div></section>;
}
