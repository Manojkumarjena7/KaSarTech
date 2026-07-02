import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, Users } from "lucide-react";
import { SectionLabel } from "@/components/sections/SectionLabel";
import { CTABanner } from "@/components/sections/CTABanner";
import { Card } from "@/components/ui/Card";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { caseStudies } from "@/lib/data/case-studies";
import { SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Case Studies",
  openGraph: { title: "Case Studies | KaSar Tech", description: "Real projects, real results. Read how KaSar Tech built Credit Intelligence, Sivam Loan, Cafe QR, DigiHub, and the Automation Framework." },
  description: "Real projects, real results. Read how KaSar Tech built Credit Intelligence, Sivam Loan, Cafe QR, DigiHub, and the Automation Framework.",
  alternates: { canonical: `${SITE_URL}/case-studies` },
};

const categoryColors: Record<string, string> = {
  Fintech:              "text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800",
  Hospitality:          "text-orange-700 dark:text-orange-400 bg-orange-50 dark:bg-orange-950 border-orange-200 dark:border-orange-800",
  "Digital Operations": "text-purple-700 dark:text-purple-400 bg-purple-50 dark:bg-purple-950 border-purple-200 dark:border-purple-800",
  "Automation Testing": "text-green-700 dark:text-green-400 bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800",
};

const statusColors: Record<string, string> = {
  live:        "text-emerald-700 bg-emerald-50 border-emerald-200 dark:text-emerald-400 dark:bg-emerald-950 dark:border-emerald-800",
  delivered:   "text-blue-700 bg-blue-50 border-blue-200 dark:text-blue-400 dark:bg-blue-950 dark:border-blue-800",
  "in-progress": "text-amber-700 bg-amber-50 border-amber-200 dark:text-amber-400 dark:bg-amber-950 dark:border-amber-800",
};

const statusLabels: Record<string, string> = {
  live: "Live in Production",
  delivered: "Delivered",
  "in-progress": "In Progress",
};

export default function CaseStudiesPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", url: "/" }, { name: "Case Studies", url: "/case-studies" }]} />

      {/* Hero */}
      <section className="pt-32 pb-16 bg-[var(--color-bg)]">
        <div className="container-base max-w-3xl">
          <SectionLabel className="mb-4">Case Studies</SectionLabel>
          <h1 className="text-4xl sm:text-5xl font-bold text-[var(--color-text-primary)] mb-5 leading-tight">
            Work That<br />
            <span className="gradient-text">Speaks for Itself</span>
          </h1>
          <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed">
            Real problems. Real solutions. Real results. Every case study here is a product KaSar Tech designed, engineered, and delivered — with honest documentation of what we built and what it achieved.
          </p>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section aria-labelledby="cs-heading" className="section-padding bg-[var(--color-bg-secondary)]">
        <div className="container-base">
          <h2 id="cs-heading" className="sr-only">All Case Studies</h2>
          <ul className="grid grid-cols-1 lg:grid-cols-2 gap-6" aria-label="Case studies">
            {caseStudies.map((cs) => (
              <li key={cs.slug}>
                <Link
                  href={`/case-studies/${cs.slug}`}
                  className="group block h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-teal)] rounded-[var(--radius-xl)]"
                >
                  <Card className="h-full flex flex-col transition-all duration-200 group-hover:border-[color:var(--color-brand-teal)]/40 group-hover:shadow-[var(--shadow-lg)] group-hover:-translate-y-0.5 rounded-[var(--radius-xl)]">
                    {/* Top accent */}
                    <div className="h-1 -mx-6 -mt-6 mb-6 rounded-t-[var(--radius-xl)] bg-gradient-to-r from-[var(--color-brand-teal)] to-[var(--color-brand-blue)]" aria-hidden="true" />

                    <div className="flex items-start justify-between gap-3 mb-4">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border ${categoryColors[cs.category] ?? "text-gray-600 bg-gray-50 border-gray-200"}`}>
                        {cs.category}
                      </span>
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border ${statusColors[cs.status]}`}>
                        {statusLabels[cs.status]}
                      </span>
                    </div>

                    <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-2 leading-snug">
                      {cs.title}
                    </h2>

                    <p className="text-2xl font-black gradient-text mb-4">{cs.headline}</p>

                    <div className="flex items-center gap-4 text-xs text-[var(--color-text-muted)] mb-5">
                      <span className="flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        {cs.timeline}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Users className="h-3.5 w-3.5" aria-hidden="true" />
                        {cs.teamSize}
                      </span>
                    </div>

                    {/* Results Preview */}
                    <div className="grid grid-cols-2 gap-3 mb-6">
                      {cs.results.slice(0, 2).map((result) => (
                        <div key={result.label} className="p-3 rounded-[var(--radius-md)] bg-[var(--color-bg-secondary)] border border-[var(--color-border)]">
                          <p className="text-lg font-black gradient-text">{result.value}</p>
                          <p className="text-xs text-[var(--color-text-muted)] mt-0.5">{result.label}</p>
                        </div>
                      ))}
                    </div>

                    {/* Tech Stack preview */}
                    <div className="flex flex-wrap gap-1.5 mb-5 flex-1">
                      {cs.techStack.flatMap((layer) => layer.technologies).slice(0, 4).map((tech) => (
                        <span key={tech} className="px-2 py-0.5 text-xs rounded-full bg-[var(--color-bg-tertiary)] text-[var(--color-text-muted)] border border-[var(--color-border)]">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-brand-teal)] group-hover:gap-2.5 transition-all duration-150 mt-auto">
                      Read full case study <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </Card>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTABanner
        headline="Want Results Like These?"
        subtext="Every one of these projects started with a conversation. Let's start yours."
        primaryLabel="Start a Project"
        primaryHref="/contact"
        secondaryLabel="See Our Products"
        secondaryHref="/products"
      />
    </>
  );
}
