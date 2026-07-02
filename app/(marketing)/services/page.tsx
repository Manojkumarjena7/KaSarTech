import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Monitor, Brain, TestTube2, Cloud, Building, Plug, Smartphone, Palette, Lightbulb, ServerCog } from "lucide-react";
import { SectionLabel } from "@/components/sections/SectionLabel";
import { CTABanner } from "@/components/sections/CTABanner";
import { Card } from "@/components/ui/Card";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { services } from "@/lib/data/services";
import { SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Services",
  openGraph: { title: "Services | KaSar Tech", description: "Web development, AI solutions, automation testing, SaaS, enterprise software, cloud/DevOps, API development, mobile apps, UI/UX design, and consulting." },
  description: "Web development, AI solutions, automation testing, SaaS development, enterprise software, cloud/DevOps, API development, mobile apps, UI/UX design, and technical consulting.",
  alternates: { canonical: `${SITE_URL}/services` },
};

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Monitor, Brain, TestTube2, Cloud, Building, Plug, Smartphone, Palette, Lightbulb, ServerCog,
};

const comparisonRows = [
  { dimension: "Code ownership", agency: "Retained by agency", kasar: "100% yours, always" },
  { dimension: "Lighthouse scores", agency: "Not guaranteed", kasar: "90+ on every project" },
  { dimension: "Test coverage", agency: "Often skipped", kasar: "Automated tests included" },
  { dimension: "Post-launch support", agency: "Paid retainer only", kasar: "30-day warranty standard" },
  { dimension: "Technology choices", agency: "What they know", kasar: "What's right for your project" },
  { dimension: "Communication", agency: "Account manager intermediary", kasar: "Direct founder access" },
];

export default function ServicesPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", url: "/" }, { name: "Services", url: "/services" }]} />

      {/* Hero */}
      <section className="pt-32 pb-16 bg-[var(--color-bg)]">
        <div className="container-base max-w-3xl">
          <SectionLabel className="mb-4">What We Build</SectionLabel>
          <h1 className="text-4xl sm:text-5xl font-bold text-[var(--color-text-primary)] mb-5 leading-tight">
            Software Engineered<br />
            <span className="gradient-text">for Every Stage</span>
          </h1>
          <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed">
            From a restaurant&apos;s first digital menu to an NBFC&apos;s AI credit platform — we build software for businesses at every scale, with the same production-grade engineering discipline.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section aria-labelledby="services-heading" className="section-padding bg-[var(--color-bg-secondary)]">
        <div className="container-base">
          <h2 id="services-heading" className="sr-only">All Services</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5" aria-label="Services offered">
            {services.map((service) => {
              const Icon = iconMap[service.icon] ?? Monitor;
              return (
                <li key={service.id}>
                  <Link
                    href={`/services/${service.id}`}
                    className="group block h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-teal)] rounded-[var(--radius-lg)]"
                  >
                    <Card className="h-full transition-all duration-200 group-hover:border-[color:var(--color-brand-teal)]/40 group-hover:shadow-[var(--shadow-lg)] group-hover:-translate-y-0.5">
                      <div className="flex items-start gap-4 mb-4">
                        <div className="h-11 w-11 rounded-[var(--radius-md)] bg-[var(--color-teal-tint)] flex items-center justify-center shrink-0 group-hover:bg-[var(--color-brand-teal)] transition-colors duration-200">
                          <Icon className="h-5 w-5 text-[var(--color-brand-teal)] group-hover:text-white transition-colors duration-200" aria-hidden="true" />
                        </div>
                        <div className="pt-1">
                          <h3 className="font-bold text-[var(--color-text-primary)]">{service.name}</h3>
                        </div>
                      </div>
                      <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed mb-4">{service.tagline}</p>
                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {service.technologies.slice(0, 3).map((tech) => (
                          <span key={tech} className="px-2 py-0.5 text-xs rounded-full bg-[var(--color-bg-tertiary)] text-[var(--color-text-muted)] border border-[var(--color-border)]">{tech}</span>
                        ))}
                        {service.technologies.length > 3 && (
                          <span className="px-2 py-0.5 text-xs rounded-full bg-[var(--color-bg-tertiary)] text-[var(--color-text-muted)] border border-[var(--color-border)]">+{service.technologies.length - 3}</span>
                        )}
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-brand-teal)] group-hover:gap-2.5 transition-all duration-150">
                        Learn more <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </Card>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Comparison */}
      <section aria-labelledby="comparison-heading" className="section-padding bg-[var(--color-bg)]">
        <div className="container-base max-w-3xl">
          <div className="text-center mb-10">
            <SectionLabel align="center" className="mb-4">Why KaSar Tech</SectionLabel>
            <h2 id="comparison-heading" className="text-3xl font-bold text-[var(--color-text-primary)]">
              The KaSar Difference
            </h2>
          </div>
          <div className="overflow-x-auto rounded-[var(--radius-xl)] border border-[var(--color-border)]">
            <table className="w-full text-sm" aria-label="KaSar Tech vs typical agency comparison">
              <thead>
                <tr className="border-b border-[var(--color-border)]">
                  <th scope="col" className="text-left px-5 py-3.5 text-[var(--color-text-muted)] font-semibold text-xs uppercase tracking-wider bg-[var(--color-bg-secondary)]">Dimension</th>
                  <th scope="col" className="text-left px-5 py-3.5 text-[var(--color-text-muted)] font-semibold text-xs uppercase tracking-wider bg-[var(--color-bg-secondary)]">Typical Agency</th>
                  <th scope="col" className="text-left px-5 py-3.5 text-[var(--color-brand-teal)] font-semibold text-xs uppercase tracking-wider bg-[var(--color-teal-tint)]">KaSar Tech</th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row, i) => (
                  <tr key={row.dimension} className={`border-b border-[var(--color-border)] last:border-0 ${i % 2 === 0 ? "bg-[var(--color-surface)]" : "bg-[var(--color-bg-secondary)]"}`}>
                    <td className="px-5 py-3.5 font-medium text-[var(--color-text-primary)]">{row.dimension}</td>
                    <td className="px-5 py-3.5 text-[var(--color-text-muted)]">{row.agency}</td>
                    <td className="px-5 py-3.5 font-semibold text-[var(--color-brand-teal)]">{row.kasar}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <CTABanner
        headline="Have a Project in Mind?"
        subtext="Tell us what you're building. We'll tell you honestly if we're the right fit."
        primaryLabel="Start a Conversation"
        primaryHref="/contact"
        secondaryLabel="See Pricing"
        secondaryHref="/pricing"
      />
    </>
  );
}
