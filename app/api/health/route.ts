import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const databaseUrl = process.env.DATABASE_URL || "";
  const authSecret = process.env.AUTH_SECRET || process.env.NEXTAUTH_SECRET || "";

  return NextResponse.json({
    ok: Boolean(authSecret && databaseUrl.startsWith("postgres")),
    nodeEnv: process.env.NODE_ENV || null,
    hasAuthSecret: Boolean(authSecret),
    authSecretLength: authSecret.length,
    hasDatabaseUrl: Boolean(databaseUrl),
    databaseUrlStartsWith: databaseUrl
      ? databaseUrl.split(":")[0] + ":"
      : null,
    hasAuthUrl: Boolean(process.env.AUTH_URL),
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || null,
  });
}
