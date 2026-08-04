import Link from "next/link";
import { type ComponentPropsWithoutRef } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";

interface ButtonProps extends ComponentPropsWithoutRef<"a"> {
  variant?: ButtonVariant;
  href: string;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "border border-border bg-transparent text-foreground hover:border-champagne hover:text-champagne",
  secondary:
    "border border-border bg-transparent text-secondary hover:border-foreground hover:text-foreground",
  ghost:
    "border-b border-border bg-transparent px-0 py-2 text-secondary hover:border-champagne hover:text-champagne",
};

export function Button({
  variant = "primary",
  href,
  className = "",
  children,
  ...props
}: ButtonProps) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center px-9 py-4 text-[11px] uppercase tracking-[0.22em] transition-colors duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </Link>
  );
}
