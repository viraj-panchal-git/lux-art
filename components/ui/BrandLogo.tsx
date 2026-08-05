import Link from "next/link";
import { BRAND_NAME, BRAND_SHORT } from "@/lib/constants";
import { cn } from "@/lib/utils";

type LogoSize = "nav" | "footer" | "loader";

export function BrandLogo({
  size = "nav",
  className = "",
  light = false,
}: {
  size?: LogoSize;
  className?: string;
  light?: boolean;
  priority?: boolean;
}) {
  const sizes = {
    nav: "text-lg md:text-xl tracking-[0.12em]",
    footer: "text-2xl md:text-3xl tracking-[0.14em]",
    loader: "text-3xl md:text-4xl tracking-[0.16em]",
  };

  return (
    <span
      className={cn(
        "luxury-heading inline-block font-normal uppercase",
        sizes[size],
        light ? "text-ivory" : "text-foreground",
        className,
      )}
      aria-label={BRAND_NAME}
    >
      {size === "nav" ? BRAND_SHORT : BRAND_NAME}
    </span>
  );
}

export function BrandWordmarkLink({
  href = "/",
  light = false,
  className = "",
}: {
  href?: string;
  light?: boolean;
  className?: string;
}) {
  return (
    <Link href={href} className={cn("transition-opacity hover:opacity-70", className)}>
      <BrandLogo size="nav" light={light} />
    </Link>
  );
}
