import { cn } from "@/lib/utils";

interface SectionLabelProps {
  children: React.ReactNode;
  className?: string;
  align?: "left" | "center";
}

export function SectionLabel({ children, className, align = "left" }: SectionLabelProps) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--color-brand-teal)]",
        align === "center" && "justify-center w-full",
        className
      )}
    >
      <span className="h-px w-6 bg-[var(--color-brand-teal)] shrink-0" aria-hidden="true" />
      {children}
      <span className="h-px w-6 bg-[var(--color-brand-teal)] shrink-0" aria-hidden="true" />
    </p>
  );
}
