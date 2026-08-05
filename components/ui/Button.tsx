import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center text-[11px] uppercase tracking-[0.22em] transition-colors duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "border border-charcoal bg-charcoal px-9 py-4 text-ivory hover:bg-ink hover:border-ink",
        secondary:
          "border border-border bg-transparent px-9 py-4 text-foreground hover:border-champagne hover:text-champagne",
        ghost:
          "border-b border-border bg-transparent px-0 py-2 text-muted hover:border-champagne hover:text-champagne",
        brass:
          "border border-champagne bg-champagne/10 px-9 py-4 text-charcoal hover:bg-champagne hover:text-ivory",
      },
      size: {
        default: "",
        sm: "px-6 py-3 text-[10px]",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { buttonVariants };
