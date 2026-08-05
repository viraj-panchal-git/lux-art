import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { addLeadNote, updateLeadStatus } from "@/lib/actions/admin";
import { deleteLead } from "@/lib/actions/cms";
import { DeleteForm } from "@/components/admin/DeleteForm";

export default async function LeadDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [lead, admins] = await Promise.all([
    prisma.lead.findUnique({ where: { id }, include: { assignedTo: true, notes: { include: { author: true }, orderBy: { createdAt: "desc" } } } }),
    prisma.user.findMany({ where: { role: "ADMIN" }, select: { id: true, name: true } }),
  ]);
  if (!lead) notFound();
  const update = updateLeadStatus.bind(null, lead.id);
  const addNote = addLeadNote.bind(null, lead.id);

  return <section>
    <p className="luxury-eyebrow text-brass">Lead detail</p>
    <h1 className="luxury-heading mt-2 text-5xl">{lead.fullName}</h1>
    <div className="mt-10 grid gap-10 lg:grid-cols-[1.15fr_.85fr]">
      <div className="divide-y divide-border border-y border-border">
        {[["Email", lead.email], ["Phone", lead.phone], ["City", lead.city], ["Property", lead.propertyType], ["Scope", lead.projectType], ["Budget", lead.budget], ["Collection", lead.preferredCollection || "—"], ["Message", lead.message || "—"]].map(([label, value]) => <div key={label} className="grid grid-cols-[130px_1fr] gap-4 py-4 text-sm"><span className="luxury-eyebrow text-muted">{label}</span><span>{value}</span></div>)}
      </div>
      <div className="space-y-10">
        <form action={async (formData) => { "use server"; await update(String(formData.get("status")), String(formData.get("assignedToId"))); }} className="border border-border p-6">
          <p className="luxury-eyebrow text-brass">Manage</p>
          <label className="mt-5 block"><span className="luxury-label">Status</span><select name="status" defaultValue={lead.status} className="luxury-input"><option>NEW</option><option>CONTACTED</option><option>QUALIFIED</option><option>WON</option><option>LOST</option></select></label>
          <label className="mt-5 block"><span className="luxury-label">Assign to</span><select name="assignedToId" defaultValue={lead.assignedToId || ""} className="luxury-input"><option value="">Unassigned</option>{admins.map((admin) => <option key={admin.id} value={admin.id}>{admin.name}</option>)}</select></label>
          <button className="mt-6 bg-charcoal px-4 py-3 text-xs uppercase tracking-[0.16em] text-warm hover:bg-brass">Save changes</button>
        </form>
        <div><p className="luxury-eyebrow text-brass">Notes</p><form action={async (formData) => { "use server"; await addNote(String(formData.get("body"))); }} className="mt-4"><textarea name="body" className="luxury-input luxury-textarea" placeholder="Add an internal note" required /><button className="mt-3 text-xs uppercase tracking-[0.18em] text-brass">Add note</button></form><div className="mt-6 divide-y divide-border">{lead.notes.map((note) => <article key={note.id} className="py-4 text-sm"><p>{note.body}</p><p className="mt-2 text-xs text-muted">{note.author?.name || "Studio"} · {note.createdAt.toLocaleDateString("en-IN")}</p></article>)}{!lead.notes.length && <p className="py-4 text-sm text-muted">No notes yet.</p>}</div></div>
        <div className="border-t border-border pt-6"><DeleteForm action={deleteLead.bind(null, lead.id)} label="Delete lead" /></div>
      </div>
    </div>
  </section>;
}
