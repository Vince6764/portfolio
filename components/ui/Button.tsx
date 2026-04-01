// ─── Button ───────────────────────────────────────────────────────────────────
// Polymorphic button with variant support.

import { cn } from "@/lib/utils";
import { forwardRef } from "react";

type Variant = "primary" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  asChild?: boolean;
}

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-cyan-400 text-ink-950 hover:bg-cyan-500 font-semibold shadow-[0_0_24px_rgba(0,229,255,0.2)] hover:shadow-[0_0_32px_rgba(0,229,255,0.35)]",
  outline:
    "border border-ink-300 dark:border-ink-600 text-ink-800 dark:text-ink-200 hover:bg-ink-100 dark:hover:bg-ink-800",
  ghost:
    "text-ink-600 dark:text-ink-400 hover:text-ink-900 dark:hover:text-ink-100 hover:bg-ink-100 dark:hover:bg-ink-800",
};

const sizeClasses: Record<Size, string> = {
  sm: "h-8  px-3 text-sm  rounded-md gap-1.5",
  md: "h-10 px-5 text-sm  rounded-lg gap-2",
  lg: "h-12 px-7 text-base rounded-xl gap-2.5",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center",
          "transition-all duration-200 ease-out",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2",
          "disabled:pointer-events-none disabled:opacity-50",
          "whitespace-nowrap font-medium",
          variantClasses[variant],
          sizeClasses[size],
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
