import Link from "next/link";
import { prisma } from "@/lib/prisma";

export default async function LeadsPage() {
  const leads = await prisma.lead.findMany({ include: { assignedTo: true }, orderBy: { createdAt: "desc" } });
  return <section>
    <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
      <div><p className="luxury-eyebrow text-brass">Enquiries</p><h1 className="luxury-heading mt-2 text-5xl">Leads</h1></div>
      <a href="/admin/leads/export" className="border border-charcoal px-4 py-3 text-xs uppercase tracking-[0.18em] hover:bg-charcoal hover:text-warm">Export CSV</a>
    </div>
    <div className="mt-8 overflow-x-auto border-t border-border">
      <table className="w-full min-w-[760px] text-left text-sm"><thead className="border-b border-border text-xs uppercase tracking-[0.14em] text-muted"><tr><th className="py-4 font-medium">Lead</th><th>Project</th><th>Budget</th><th>Status</th><th>Assigned</th><th>Received</th></tr></thead>
        <tbody className="divide-y divide-border">{leads.map((lead) => <tr key={lead.id} className="hover:bg-layer/40"><td className="py-4"><Link href={`/admin/leads/${lead.id}`} className="hover:text-brass">{lead.fullName}<span className="mt-1 block text-xs text-muted">{lead.email}</span></Link></td><td>{lead.projectType}<span className="mt-1 block text-xs text-muted">{lead.city}</span></td><td>{lead.budget}</td><td><span className="border border-border px-2 py-1 text-xs">{lead.status}</span></td><td className="text-muted">{lead.assignedTo?.name || "—"}</td><td className="text-muted">{lead.createdAt.toLocaleDateString("en-IN")}</td></tr>)}</tbody>
      </table>
      {!leads.length && <p className="py-6 text-sm text-muted">No leads to display.</p>}
    </div>
  </section>;
}
