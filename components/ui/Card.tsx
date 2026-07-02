import { cn } from "@/lib/utils";
import { forwardRef } from "react";

type CardVariant = "default" | "raised" | "glass" | "teal" | "flat";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  as?: "div" | "article" | "li" | "section";
  padding?: "none" | "sm" | "md" | "lg";
}

const variantStyles: Record<CardVariant, string> = {
  default: "bg-[var(--color-surface)] border border-[var(--color-border)] shadow-[var(--shadow-card)]",
  raised:  "bg-[var(--color-surface-raised)] border border-[var(--color-border)]",
  glass:   "bg-white/60 dark:bg-white/5 backdrop-blur-md border border-white/20 dark:border-white/10",
  teal:    "bg-[var(--color-teal-tint)] border border-[color:var(--color-brand-teal)]/20",
  flat:    "bg-[var(--color-bg-secondary)] border border-transparent",
};

const paddingStyles: Record<string, string> = {
  none: "",
  sm:   "p-4",
  md:   "p-6",
  lg:   "p-8",
};

export const Card = forwardRef<HTMLElement, CardProps>(
  ({ className, variant = "default", as = "div", padding = "md", children, ...props }, ref) => {
    const Tag = as as React.ElementType;
    return (
      <Tag
        ref={ref}
        className={cn(
          "rounded-[var(--radius-lg)]",
          variantStyles[variant],
          paddingStyles[padding],
          className
        )}
        {...props}
      >
        {children}
      </Tag>
    );
  }
);
Card.displayName = "Card";
