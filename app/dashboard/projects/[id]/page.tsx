import { notFound } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

type Item = { name?: string; url?: string; amount?: string; status?: string };
function readJson<T>(value: string | null, fallback: T): T { try { return value ? JSON.parse(value) as T : fallback; } catch { return fallback; } }
function ResourceList({ title, items }: { title: string; items: Item[] }) {
  return <div className="border-t border-border pt-5"><h2 className="luxury-heading text-2xl">{title}</h2><div className="mt-3 divide-y divide-border">{items.map((item, index) => <a key={`${item.name}-${index}`} href={item.url || "#"} className="flex items-center justify-between gap-3 py-3 text-sm hover:text-brass"><span>{item.name || "Untitled item"}</span><span className="text-xs text-muted">{item.amount || item.status || "View →"}</span></a>)}{!items.length && <p className="py-3 text-sm text-muted">Nothing shared yet.</p>}</div></div>;
}
export default async function ClientProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const session = await auth(); const { id } = await params;
  const project = await prisma.clientProject.findFirst({ where: { id, userId: session!.user.id } });
  if (!project) notFound();
  const timeline = readJson<{ label: string; date?: string; done?: boolean }[]>(project.timeline, []);
  const updates = readJson<{ date?: string; title?: string; body?: string }[]>(project.updates, []);
  const warranty = readJson<{ status?: string; coverage?: string; digitalId?: string }>(project.warranty, {});
  return <section><p className="luxury-eyebrow text-brass">{project.status}</p><h1 className="luxury-heading mt-2 text-5xl">{project.title}</h1><p className="mt-3 text-sm text-muted">{project.location}</p><div className="mt-10"><div className="flex justify-between text-xs uppercase tracking-[0.16em]"><span>Project progress</span><span>{project.progress}%</span></div><div className="mt-3 h-px bg-border"><div className="h-px bg-brass" style={{ width: `${project.progress}%` }} /></div></div><div className="mt-12 grid gap-12 xl:grid-cols-2"><div><h2 className="luxury-heading text-3xl">Timeline</h2><div className="mt-5 divide-y divide-border">{timeline.map((step, index) => <div key={`${step.label}-${index}`} className="flex items-center justify-between py-4 text-sm"><span>{step.label}</span><span className={step.done ? "text-brass" : "text-muted"}>{step.done ? "Complete" : step.date || "Upcoming"}</span></div>)}</div><h2 className="luxury-heading mt-12 text-3xl">Latest updates</h2><div className="mt-5 divide-y divide-border">{updates.map((update, index) => <article key={`${update.title}-${index}`} className="py-4"><p className="text-sm">{update.title}</p><p className="mt-2 text-sm leading-6 text-muted">{update.body}</p><p className="mt-2 text-xs text-brass">{update.date}</p></article>)}</div></div><div className="space-y-10"><ResourceList title="Drawings" items={readJson<Item[]>(project.drawings, [])} /><ResourceList title="3D visualisations" items={readJson<Item[]>(project.designs3d, [])} /><ResourceList title="Documents" items={readJson<Item[]>(project.documents, [])} /><ResourceList title="Invoices" items={readJson<Item[]>(project.invoices, [])} /><div className="border-t border-border pt-5"><h2 className="luxury-heading text-2xl">Warranty</h2><p className="mt-3 text-sm text-muted">{warranty.coverage || warranty.status || "Warranty details will appear on handover."}</p><p className="mt-2 text-xs uppercase tracking-[0.16em] text-brass">{warranty.digitalId}</p></div></div></div></section>;
}
