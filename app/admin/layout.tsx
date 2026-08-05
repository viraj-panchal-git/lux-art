import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { logoutAction } from "@/lib/actions/auth";

const links = [
  ["Overview", "/admin"],
  ["Leads", "/admin/leads"],
  ["Projects", "/admin/projects"],
  ["Blog", "/admin/blog"],
  ["Materials", "/admin/materials"],
  ["Collections", "/admin/collections"],
  ["FAQs", "/admin/faqs"],
  ["Testimonials", "/admin/testimonials"],
  ["Services", "/admin/services"],
  ["Media", "/admin/media"],
  ["Analytics", "/admin/analytics"],
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  if (session?.user?.role !== "ADMIN") redirect("/login");

  return (
    <div className="portal-shell grid min-h-screen md:grid-cols-[250px_1fr]">
      <aside className="border-b border-border px-6 py-8 md:border-r md:border-b-0">
        <Link href="/admin" className="luxury-heading text-3xl">LuxLayer<span className="text-brass">.</span></Link>
        <p className="luxury-eyebrow mt-2 text-muted">Studio administration</p>
        <nav className="mt-12 grid gap-1">
          {links.map(([label, href]) => (
            <Link key={href} href={href} className="border-l border-transparent py-2 pl-3 text-sm text-muted hover:border-brass hover:text-charcoal">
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
