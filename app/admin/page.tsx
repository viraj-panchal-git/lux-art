import Link from "next/link";
import { prisma } from "@/lib/prisma";

const statuses = ["NEW", "CONTACTED", "QUALIFIED", "WON", "LOST"];

export default async function AdminOverviewPage() {
  const [totalProjects, recentLeads, grouped] = await Promise.all([
    prisma.project.count(),
    prisma.lead.findMany({ orderBy: { createdAt: "desc" }, take: 6 }),
    prisma.lead.groupBy({ by: ["status"], _count: { _all: true } }),
  ]);
  const byStatus = new Map(grouped.map((item) => [item.status, item._count._all]));

  return (
    <section>
      <p className="luxury-eyebrow text-brass">Studio overview</p>
      <h1 className="luxury-heading mt-3 text-5xl">Good morning.</h1>
      <div className="mt-10 grid gap-px border border-border bg-border sm:grid-cols-3">
        <div className="bg-background p-6"><p className="luxury-eyebrow text-muted">Portfolio projects</p><p className="luxury-heading mt-4 text-4xl">{totalProjects}</p></div>
        {statuses.slice(0, 2).map((status) => <div key={status} className="bg-background p-6"><p className="luxury-eyebrow text-muted">{status.toLowerCase()} leads</p><p className="luxury-heading mt-4 text-4xl">{byStatus.get(status) || 0}</p></div>)}
      </div>
      <div className="mt-12 flex items-end justify-between border-b border-border pb-4">
        <div><p className="luxury-eyebrow text-brass">Enquiries</p><h2 className="luxury-heading mt-2 text-3xl">Recent leads</h2></div>
        <Link href="/admin/leads" className="text-xs uppercase tracking-[0.18em] text-brass">View all</Link>
      </div>
      <div className="divide-y divide-border">
        {recentLeads.map((lead) => <Link key={lead.id} href={`/admin/leads/${lead.id}`} className="grid gap-2 py-5 text-sm hover:text-brass md:grid-cols-4"><span>{lead.fullName}</span><span className="text-muted">{lead.city}</span><span className="text-muted">{lead.projectType}</span><span className="text-muted">{lead.status}</span></Link>)}
        {!recentLeads.length && <p className="py-6 text-sm text-muted">No enquiries have arrived yet.</p>}
      </div>
    </section>
  );
}
