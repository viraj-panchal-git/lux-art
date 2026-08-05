"use client";

import { useState } from "react";
import { getSession, signIn } from "next-auth/react";
import Link from "next/link";
import { BrandLogo } from "@/components/ui/BrandLogo";

export default function LoginPage() {
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setPending(true);
    const form = new FormData(e.currentTarget);
    const result = await signIn("credentials", {
      email: String(form.get("email") || ""),
      password: String(form.get("password") || ""),
      redirect: false,
    });

    if (result?.error) {
      setError("We could not verify those credentials.");
      setPending(false);
      return;
    }

    const session = await getSession();
    const role = (session?.user as { role?: string } | undefined)?.role;
    window.location.assign(role === "ADMIN" ? "/admin" : "/dashboard");
  }

  return (
    <section className="flex min-h-screen items-center justify-center bg-layer px-6 py-16">
      <div className="w-full max-w-md">
        <Link href="/" className="mb-10 inline-block">
          <BrandLogo size="nav" />
        </Link>
        <form
          onSubmit={submit}
          className="border border-border bg-background p-8 md:p-10"
        >
          <p className="luxury-eyebrow text-champagne">Client & studio access</p>
          <h1 className="luxury-heading mt-3 text-4xl text-foreground">
            Welcome back.
          </h1>
          <p className="luxury-body mt-3 text-sm text-muted">
            Sign in to manage enquiries or follow your project.
          </p>

          <label className="luxury-label mt-8 block" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            className="luxury-input"
            name="email"
            type="email"
            required
            autoComplete="email"
          />

          <label className="luxury-label mt-5 block" htmlFor="password">
            Password
          </label>
          <input
            id="password"
            className="luxury-input"
            name="password"
            type="password"
            required
            autoComplete="current-password"
          />

          {error && <p className="mt-4 text-sm text-red-700">{error}</p>}

          <button
            type="submit"
            disabled={pending}
            className="mt-8 w-full bg-charcoal px-6 py-4 text-[11px] uppercase tracking-[0.22em] text-ivory transition-opacity disabled:opacity-60"
          >
            {pending ? "Signing in…" : "Sign in"}
          </button>
        </form>
      </div>
    </section>
  );
}
