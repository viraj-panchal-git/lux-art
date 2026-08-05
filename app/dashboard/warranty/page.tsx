import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
function readWarranty(value: string | null) { try { return value ? JSON.parse(value) as { status?: string; coverage?: string; digitalId?: string } : {}; } catch { return {}; } }
export default async function WarrantyPage() {
  const session = await auth();
  const projects = await prisma.clientProject.findMany({ where: { userId: session!.user.id }, orderBy: { updatedAt: "desc" } });
  return <section><p className="luxury-eyebrow text-brass">Care beyond handover</p><h1 className="luxury-heading mt-2 text-5xl">Warranty</h1><p className="mt-4 max-w-xl text-sm leading-7 text-muted">Your workmanship and material coverage details are retained here for easy reference.</p><div className="mt-10 divide-y divide-border border-y border-border">{projects.map((project) => { const warranty = readWarranty(project.warranty); return <article key={project.id} className="py-6"><p className="luxury-heading text-3xl">{project.title}</p><div className="mt-4 grid gap-4 text-sm md:grid-cols-3"><div><p className="luxury-eyebrow text-muted">Coverage</p><p className="mt-2">{warranty.coverage || "Available on handover"}</p></div><div><p className="luxury-eyebrow text-muted">Status</p><p className="mt-2">{warranty.status || "Pending"}</p></div><div><p className="luxury-eyebrow text-muted">Digital ID</p><p className="mt-2">{warranty.digitalId || "—"}</p></div></div></article>; })}{!projects.length && <p className="py-6 text-sm text-muted">No project warranty information yet.</p>}</div></section>;
}
