"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { buttonVariants, type ButtonProps } from "@/components/ui/Button";

interface LinkButtonProps extends Omit<ButtonProps, "asChild"> {
  href: string;
}

export function LinkButton({
  href,
  className,
  variant = "primary",
  size,
  children,
  ...props
}: LinkButtonProps) {
  return (
    <Link
      href={href}
      className={cn(buttonVariants({ variant, size }), className)}
      {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
    >
      {children}
    </Link>
  );
}
