import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface CTABannerProps {
  headline?: string;
  subtext?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function CTABanner({
  headline = "Ready to Build Something Great?",
  subtext = "Let's talk about your project. No pitch. No pressure.",
  primaryLabel = "Start a Project",
  primaryHref = "/contact",
  secondaryLabel = "See Our Work",
  secondaryHref = "/case-studies",
}: CTABannerProps) {
  return (
    <section
      aria-labelledby="cta-heading"
      className="relative overflow-hidden bg-[var(--color-brand-teal)] dark:bg-gradient-to-br dark:from-teal-900 dark:to-blue-900"
    >
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10" aria-hidden="true">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="cta-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#cta-grid)" />
        </svg>
      </div>

      <div className="relative container-base section-padding text-center">
        <h2
          id="cta-heading"
          className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight"
        >
          {headline}
        </h2>
        <p className="text-teal-100 text-lg mb-8 max-w-xl mx-auto">{subtext}</p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            asChild
            size="lg"
            className="bg-white text-[var(--color-brand-teal)] hover:bg-teal-50 border-white shadow-lg font-semibold"
          >
            <Link href={primaryHref}>
              {primaryLabel}
              <ArrowRight className="h-4 w-4 ml-1" aria-hidden="true" />
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="ghost"
            className="text-white border border-white/40 hover:bg-white/10 hover:text-white"
          >
            <Link href={secondaryHref}>{secondaryLabel}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
