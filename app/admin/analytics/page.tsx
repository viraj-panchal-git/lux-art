import { prisma } from "@/lib/prisma";
const stages = ["NEW", "CONTACTED", "QUALIFIED", "WON", "LOST"];
export default async function AnalyticsPage() {
  const grouped = await prisma.lead.groupBy({ by: ["status"], _count: { _all: true } });
  const counts = new Map(grouped.map((row) => [row.status, row._count._all]));
  const total = grouped.reduce((sum, row) => sum + row._count._all, 0);
  return <section><p className="luxury-eyebrow text-brass">Enquiry performance</p><h1 className="luxury-heading mt-2 text-5xl">Lead funnel</h1><p className="mt-4 text-sm text-muted">{total} total enquiries recorded.</p><div className="mt-10 space-y-5">{stages.map((stage) => { const count = counts.get(stage) || 0; const width = total ? `${(count / total) * 100}%` : "0%"; return <div key={stage}><div className="mb-2 flex justify-between text-xs uppercase tracking-[0.16em]"><span>{stage}</span><span>{count}</span></div><div className="h-px bg-border"><div className="h-px bg-brass" style={{ width }} /></div></div>; })}</div></section>;
}
