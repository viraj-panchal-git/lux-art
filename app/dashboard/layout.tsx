import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { logoutAction } from "@/lib/actions/auth";

const links = [
  ["Overview", "/dashboard"],
  ["My projects", "/dashboard"],
  ["Documents", "/dashboard"],
  ["Support", "/dashboard/support"],
  ["Warranty", "/dashboard/warranty"],
];

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");
  if (session.user.role === "ADMIN") redirect("/admin");

  return (
    <div className="portal-shell grid min-h-screen md:grid-cols-[250px_1fr]">
      <aside className="border-b border-border px-6 py-8 md:border-r md:border-b-0">
        <Link href="/dashboard" className="luxury-heading text-3xl">LuxLayer<span className="text-brass">.</span></Link>
        <p className="luxury-eyebrow mt-2 text-muted">Client atelier</p>
        <nav className="mt-12 grid gap-1">
          {links.map(([label, href]) => (
            <Link key={label} href={href} className="border-l border-transparent py-2 pl-3 text-sm text-muted hover:border-brass hover:text-charcoal">
              {label}
            </Link>
          ))}
        </nav>
        <form action={logoutAction} className="mt-12">
          <button className="text-xs uppercase tracking-[0.18em] text-muted hover:text-brass">Sign out</button>
        </form>
      </aside>
      <main className="min-w-0 p-6 md:p-10">{children}</main>
    </div>
  );
}
