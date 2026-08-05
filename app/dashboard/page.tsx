import Link from "next/link";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function DashboardPage() {
  const session = await auth();
  const projects = await prisma.clientProject.findMany({ where: { userId: session!.user.id }, orderBy: { updatedAt: "desc" } });
  return <section><p className="luxury-eyebrow text-brass">Client dashboard</p><h1 className="luxury-heading mt-2 text-5xl">Welcome, {session!.user.name.split(" ")[0]}.</h1><p className="mt-4 text-sm leading-7 text-muted">A considered view of your project, its milestones, and every document that matters.</p><div className="mt-12 border-t border-border">{projects.map((project) => <Link key={project.id} href={`/dashboard/projects/${project.id}`} className="block border-b border-border py-6 hover:bg-layer/40"><div className="flex flex-wrap items-baseline justify-between gap-3"><div><p className="luxury-heading text-3xl">{project.title}</p><p className="mt-2 text-sm text-muted">{project.location} · {project.status}</p></div><span className="text-xs uppercase tracking-[0.16em] text-brass">Open project →</span></div><div className="mt-5 h-px bg-border"><div className="h-px bg-brass" style={{ width: `${project.progress}%` }} /></div><p className="mt-2 text-xs uppercase tracking-[0.16em] text-muted">{project.progress}% complete</p></Link>)}{!projects.length && <p className="py-6 text-sm text-muted">Your project will appear here when it is ready.</p>}</div></section>;
}
