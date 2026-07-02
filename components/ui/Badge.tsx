import { cn } from "@/lib/utils";
import type { ProductStatus, RoadmapStatus } from "@/types";

type BadgeVariant = "live" | "beta" | "upcoming" | "new" | "planned" | "in-progress" | "released" | "testing" | "research" | "completed" | "default";

interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
  showDot?: boolean;
}

const variantStyles: Record<BadgeVariant, string> = {
  live:         "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950 dark:text-emerald-400 dark:border-emerald-800",
  beta:         "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950 dark:text-amber-400 dark:border-amber-800",
  upcoming:     "bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950 dark:text-indigo-400 dark:border-indigo-800",
  new:          "bg-[var(--color-blue-tint)] text-blue-700 border-blue-200 dark:text-blue-400 dark:border-blue-800",
  planned:      "bg-slate-50 text-slate-600 border-slate-200 dark:bg-slate-900 dark:text-slate-400 dark:border-slate-700",
  "in-progress":"bg-teal-50 text-teal-700 border-teal-200 dark:bg-teal-950 dark:text-teal-400 dark:border-teal-800",
  released:     "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950 dark:text-emerald-400 dark:border-emerald-800",
  testing:      "bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950 dark:text-purple-400 dark:border-purple-800",
  research:     "bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-950 dark:text-orange-400 dark:border-orange-800",
  completed:    "bg-slate-100 text-slate-500 border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700",
  default:      "bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)] border-[var(--color-border)]",
};

const dotStyles: Record<BadgeVariant, string> = {
  live:         "bg-emerald-500",
  beta:         "bg-amber-500",
  upcoming:     "bg-indigo-500 animate-pulse-dot",
  new:          "bg-blue-500",
  planned:      "bg-slate-400",
  "in-progress":"bg-teal-500",
  released:     "bg-emerald-500",
  testing:      "bg-purple-500",
  research:     "bg-orange-500",
  completed:    "bg-slate-400",
  default:      "bg-slate-400",
};

export function Badge({ variant = "default", children, className, showDot = false }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-semibold rounded-full border",
        variantStyles[variant],
        className
      )}
    >
      {showDot && (
        <span className={cn("h-1.5 w-1.5 rounded-full shrink-0", dotStyles[variant])} aria-hidden="true" />
      )}
      {children}
    </span>
  );
}

export function ProductStatusBadge({ status }: { status: ProductStatus }) {
  const map: Record<ProductStatus, { variant: BadgeVariant; label: string }> = {
    live:            { variant: "live", label: "Live" },
    beta:            { variant: "beta", label: "Beta" },
    upcoming:        { variant: "upcoming", label: "Coming Soon" },
    "in-development": { variant: "in-progress", label: "In Development" },
  };
  const { variant, label } = map[status];
  return <Badge variant={variant} showDot>{label}</Badge>;
}

export function RoadmapStatusBadge({ status }: { status: RoadmapStatus }) {
  const map: Record<RoadmapStatus, { variant: BadgeVariant; label: string }> = {
    planned:    { variant: "planned", label: "Planned" },
    research:   { variant: "research", label: "Research" },
    in_progress:{ variant: "in-progress", label: "In Progress" },
    testing:    { variant: "testing", label: "Testing" },
    released:   { variant: "released", label: "Released" },
    completed:  { variant: "completed", label: "Completed" },
  };
  const { variant, label } = map[status];
  return <Badge variant={variant} showDot>{label}</Badge>;
}
