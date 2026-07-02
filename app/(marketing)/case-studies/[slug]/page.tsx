import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Clock, Users, ArrowRight, Star, TrendingUp } from "lucide-react";
import { SectionLabel } from "@/components/sections/SectionLabel";
import { CTABanner } from "@/components/sections/CTABanner";
import { Card } from "@/components/ui/Card";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { caseStudies } from "@/lib/data/case-studies";
import { products } from "@/lib/data/products";
import { CASE_STUDY_SLUGS, SITE_URL } from "@/lib/constants";

export async function generateStaticParams() {
  return CASE_STUDY_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const cs = caseStudies.find((c) => c.slug === slug);
  if (!cs) return { title: "Case Study Not Found" };
  const desc = `${cs.headline} — A KaSar Tech case study on ${cs.category}.`;
  return {
    title: cs.title,
    description: desc,
    alternates: { canonical: `${SITE_URL}/case-studies/${slug}` },
    openGraph: { title: `${cs.title} | KaSar Tech`, description: desc },
  };
}

const statusConfig: Record<string, { label: string; color: string }> = {
  live:         { label: "Live in Production", color: "text-emerald-700 bg-emerald-50 border-emerald-200 dark:text-emerald-400 dark:bg-emerald-950 dark:border-emerald-800" },
  delivered:    { label: "Delivered", color: "text-blue-700 bg-blue-50 border-blue-200 dark:text-blue-400 dark:bg-blue-950 dark:border-blue-800" },
  "in-progress":{ label: "In Progress", color: "text-amber-700 bg-amber-50 border-amber-200 dark:text-amber-400 dark:bg-amber-950 dark:border-amber-800" },
};

export default async function CaseStudyDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cs = caseStudies.find((c) => c.slug === slug);
  if (!cs) notFound();

  const product = products.find((p) => p.id === cs.productId);
  const status = statusConfig[cs.status] ?? statusConfig.delivered;

  return (
    <>
      <BreadcrumbJsonLd items={[
        { name: "Home", url: "/" },
        { name: "Case Studies", url: "/case-studies" },
        { name: cs.title, url: `/case-studies/${slug}` },
      ]} />

      {/* Hero */}
      <section className="pt-32 pb-16 bg-[var(--color-bg)]">
        <div className="container-base max-w-4xl">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-2 text-sm text-[var(--color-text-muted)]">
              <li><Link href="/" className="hover:text-[var(--color-brand-teal)] transition-colors">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/case-studies" className="hover:text-[var(--color-brand-teal)] transition-colors">Case Studies</Link></li>
              <li aria-hidden="true">/</li>
              <li className="text-[var(--color-text-primary)] truncate max-w-xs" aria-current="page">{cs.title}</li>
            </ol>
          </nav>

          {/* Top accent bar */}
          <div className="h-1 rounded-full bg-gradient-to-r from-[var(--color-brand-teal)] to-[var(--color-brand-blue)] mb-8 w-24" aria-hidden="true" />

          <div className="flex flex-wrap items-center gap-3 mb-5">
            <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border ${status.color}`}>
              {status.label}
            </span>
            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border border-[var(--color-border)] text-[var(--color-text-secondary)] bg-[var(--color-bg-secondary)]">
              {cs.category}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--color-text-primary)] mb-4 leading-tight">
            {cs.title}
          </h1>

          <p className="text-2xl sm:text-3xl font-black gradient-text mb-6">{cs.headline}</p>

          <div className="flex flex-wrap items-center gap-6 text-sm text-[var(--color-text-muted)]">
            <span className="flex items-center gap-2">
              <Clock className="h-4 w-4" aria-hidden="true" />
              <span><strong className="text-[var(--color-text-primary)]">Timeline:</strong> {cs.timeline}</span>
            </span>
            <span className="flex items-center gap-2">
              <Users className="h-4 w-4" aria-hidden="true" />
              <span><strong className="text-[var(--color-text-primary)]">Team:</strong> {cs.teamSize}</span>
            </span>
          </div>
        </div>
      </section>

      {/* Project Overview Table */}
      <section aria-labelledby="overview-heading" className="section-padding bg-[var(--color-bg-secondary)]">
        <div className="container-base max-w-4xl">
          <SectionLabel className="mb-4">Project Overview</SectionLabel>
          <h2 id="overview-heading" className="text-2xl font-bold text-[var(--color-text-primary)] mb-6">
            At a Glance
          </h2>
          <div className="overflow-x-auto rounded-[var(--radius-xl)] border border-[var(--color-border)]">
            <table className="w-full text-sm" aria-label="Project overview details">
              <tbody>
                {[
                  { label: "Client Type", value: cs.clientType },
                  { label: "Industry", value: cs.category },
                  { label: "Project Timeline", value: cs.timeline },
                  { label: "Engineering Team", value: cs.teamSize },
                  { label: "Project Status", value: status.label },
                  { label: "Technology Platform", value: cs.techStack[0]?.technologies.join(", ") ?? "—" },
                ].map((row, i) => (
                  <tr key={row.label} className={`border-b border-[var(--color-border)] last:border-0 ${i % 2 === 0 ? "bg-[var(--color-surface)]" : "bg-[var(--color-bg-secondary)]"}`}>
                    <td className="px-5 py-3.5 font-semibold text-[var(--color-text-primary)] w-40">{row.label}</td>
                    <td className="px-5 py-3.5 text-[var(--color-text-secondary)]">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Results */}
      <section aria-labelledby="results-heading" className="section-padding bg-[var(--color-bg)]">
        <div className="container-base max-w-4xl">
          <div className="flex items-center gap-3 mb-8">
            <TrendingUp className="h-5 w-5 text-[var(--color-brand-teal)]" aria-hidden="true" />
            <div>
              <SectionLabel className="mb-0">Results</SectionLabel>
            </div>
          </div>
          <h2 id="results-heading" className="text-2xl sm:text-3xl font-bold text-[var(--color-text-primary)] mb-8">
            Measurable Outcomes
          </h2>
          <ul className="grid grid-cols-2 sm:grid-cols-4 gap-4" aria-label="Project results">
            {cs.results.map((result) => (
              <li key={result.label}>
                <Card className="text-center p-5">
                  <p className="text-3xl font-black gradient-text mb-1">{result.value}</p>
                  <p className="text-sm font-semibold text-[var(--color-text-primary)] mb-1">{result.label}</p>
                  <p className="text-xs text-[var(--color-text-muted)] leading-relaxed">{result.description}</p>
                </Card>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Tech Stack */}
      <section aria-labelledby="cs-stack-heading" className="section-padding bg-[var(--color-bg-secondary)]">
        <div className="container-base max-w-3xl">
          <SectionLabel className="mb-4">Technology Stack</SectionLabel>
          <h2 id="cs-stack-heading" className="text-2xl font-bold text-[var(--color-text-primary)] mb-6">
            Built With
          </h2>
          <div className="space-y-3">
            {cs.techStack.map((layer) => (
              <div key={layer.layer} className="flex items-start gap-4 p-4 rounded-[var(--radius-lg)] bg-[var(--color-surface)] border border-[var(--color-border)]">
                <span className="text-xs font-bold text-[var(--color-brand-teal)] w-24 shrink-0 pt-0.5 uppercase tracking-wide">{layer.layer}</span>
                <div className="flex flex-wrap gap-2">
                  {layer.technologies.map((tech) => (
                    <span key={tech} className="px-2.5 py-1 text-xs font-medium rounded-full bg-[var(--color-bg-secondary)] border border-[var(--color-border)] text-[var(--color-text-primary)]">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      {cs.testimonial && (
        <section aria-labelledby="testimonial-heading" className="section-padding bg-[var(--color-brand-teal)]">
          <div className="container-base max-w-2xl text-center">
            <div className="flex justify-center gap-1 mb-6">
              {Array.from({ length: cs.testimonial.rating }).map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-white text-white" aria-hidden="true" />
              ))}
            </div>
            <h2 id="testimonial-heading" className="sr-only">Client Testimonial</h2>
            <blockquote className="text-xl sm:text-2xl font-medium text-white leading-relaxed mb-6 italic">
              &quot;{cs.testimonial.text}&quot;
            </blockquote>
            <footer>
              <p className="font-bold text-white">{cs.testimonial.name}</p>
              <p className="text-teal-100 text-sm">{cs.testimonial.role}, {cs.testimonial.company}</p>
            </footer>
          </div>
        </section>
      )}

      {/* Related Product */}
      {product && (
        <section aria-labelledby="related-product-heading" className="section-padding bg-[var(--color-bg)]">
          <div className="container-base max-w-2xl">
            <SectionLabel className="mb-4">The Product</SectionLabel>
            <h2 id="related-product-heading" className="text-2xl font-bold text-[var(--color-text-primary)] mb-5">
              View the Full Product
            </h2>
            <Link href={`/products/${product.id}`} className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-teal)] rounded-[var(--radius-xl)]">
              <Card className="group-hover:border-[color:var(--color-brand-teal)]/40 group-hover:shadow-[var(--shadow-lg)] transition-all duration-200 rounded-[var(--radius-xl)]">
                <div className="flex items-start gap-5">
                  <div className="h-14 w-14 rounded-[var(--radius-xl)] bg-gradient-to-br from-teal-400 to-blue-500 flex items-center justify-center shrink-0">
                    <span className="text-white font-black text-lg">{product.name.slice(0, 2).toUpperCase()}</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg text-[var(--color-text-primary)]">{product.name}</h3>
                    <p className="text-sm text-[var(--color-text-secondary)] mt-1 mb-3">{product.tagline}</p>
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-brand-teal)] group-hover:gap-2.5 transition-all">
                      View product <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </Card>
            </Link>
          </div>
        </section>
      )}

      <CTABanner
        headline="Building Something Similar?"
        subtext="Let's talk about your project. We've done this before — we can do it for you."
        primaryLabel="Start a Project"
        primaryHref="/contact"
        secondaryLabel="All Case Studies"
        secondaryHref="/case-studies"
      />
    </>
  );
}
