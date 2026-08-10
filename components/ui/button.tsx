import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium font-body transition-all duration-200 disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-deep",
  {
    variants: {
      variant: {
        primary:
          "bg-signal-gradient text-onaccent font-semibold shadow-[0_0_0_1px_rgba(45,212,232,0.3),0_8px_24px_-8px_rgba(45,212,232,0.5)] hover:shadow-[0_0_0_1px_rgba(45,212,232,0.5),0_12px_32px_-8px_rgba(45,212,232,0.7)] hover:-translate-y-0.5",
        secondary:
          "border border-line bg-panel text-ink hover:border-signal/50 hover:bg-panel2",
        ghost: "text-muted hover:text-ink hover:bg-panel",
      },
      size: {
        default: "h-11 px-6",
        sm: "h-9 px-4 text-xs",
        lg: "h-12 px-8 text-base",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
