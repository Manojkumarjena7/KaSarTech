import type { Metadata } from "next";
import { Shield, CheckCircle, Star, Zap, Award, Clock, Code2 } from "lucide-react";
import { SectionLabel } from "@/components/sections/SectionLabel";
import { CTABanner } from "@/components/sections/CTABanner";
import { Card } from "@/components/ui/Card";
import { Accordion } from "@/components/ui/Accordion";
import { BreadcrumbJsonLd, FAQJsonLd } from "@/components/seo/JsonLd";
import { reviews } from "@/lib/data/reviews";
import { SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Trust Center",
  openGraph: { title: "Trust Center | KaSar Tech", description: "Why businesses trust KaSar Tech — customer reviews, security practices, quality standards, and performance metrics." },
  description: "Why businesses trust KaSar Tech — customer reviews, security practices, quality standards, performance metrics, and answers to common questions.",
  alternates: { canonical: `${SITE_URL}/trust` },
};

const differentiators = [
  {
    icon: Code2,
    title: "Technical Excellence",
    description: "We build with TypeScript, Next.js 16, and React 19 — production-grade from day one. No shortcuts, no hacks, no technical debt by design.",
  },
  {
    icon: Zap,
    title: "AI-Native Approach",
    description: "AI is embedded into our products and process — not bolted on as an afterthought. Every product is designed with an AI-first mindset.",
  },
  {
    icon: Award,
    title: "Production-Grade Delivery",
    description: "Every project ships with 90+ Lighthouse scores, WCAG accessibility, full test coverage, and security headers. Quality is a requirement, not a feature.",
  },
  {
    icon: Clock,
    title: "Long-Term Partnership",
    description: "We don't disappear after launch. We maintain, iterate, and grow alongside your product — because your success is our success.",
  },
  {
    icon: Shield,
    title: "Transparent Communication",
    description: "Honest timelines, honest scope conversations, and direct access to founders. No account manager intermediaries, no surprises.",
  },
];

const securityItems = [
  { label: "HTTPS Enforced", description: "Every deployment uses automatic TLS via Vercel — no plain HTTP, ever." },
  { label: "Data Encrypted at Rest", description: "All database data encrypted at rest using AES-256 via Supabase PostgreSQL." },
  { label: "Row-Level Security", description: "Supabase RLS policies enforce data access rules at the database layer — not just application code." },
  { label: "No Unauthorised Sharing", description: "We never share client data with third parties without explicit written consent." },
];

const qualityItems = [
  { label: "100% PR Review", description: "Every line of production code is reviewed before merge — no exceptions." },
  { label: "Automated Test Coverage", description: "Unit and E2E tests on all critical user flows for every product we ship." },
  { label: "Lighthouse CI", description: "Performance, accessibility, and SEO scores enforced in CI — builds fail if scores drop below threshold." },
  { label: "Accessibility Audit", description: "axe-core accessibility audit runs on every PR — zero critical violations required to merge." },
];

const performanceMetrics = [
  { metric: "Lighthouse Performance", value: "90+", note: "On all published pages" },
  { metric: "Lighthouse Accessibility", value: "95+", note: "WCAG 2.1 AA compliant" },
  { metric: "API Response Times", value: "<200ms", note: "For all read endpoints" },
  { metric: "Uptime", value: "99.9%", note: "Vercel SLA" },
  { metric: "Code Review Coverage", value: "100%", note: "Every production PR reviewed" },
  { metric: "Test Coverage", value: "All critical paths", note: "Unit + E2E tests" },
];

const trustFAQ = [
  { question: "What happens after I contact KaSar Tech?", answer: "We respond within 24 business hours (Monday to Saturday). If your project is a fit, we schedule a discovery call to understand your requirements, then provide a detailed proposal within 3–5 business days." },
  { question: "Do you sign NDAs before discussing my project?", answer: "Yes. We sign mutual NDAs for any project involving proprietary business logic, sensitive data, or confidential product plans. Just ask and we'll send one before any detailed conversation." },
  { question: "Do you provide ongoing support after delivery?", answer: "Every project includes a 30-day warranty period. After that, we offer maintenance retainers. We don't disappear after handover — we're a long-term partner, not a one-time vendor." },
  { question: "Who owns the code after delivery?", answer: "You do. 100%. We transfer all code, credentials, and infrastructure access to you at project completion. No proprietary frameworks, no vendor lock-in." },
  { question: "How do you handle data security in projects?", answer: "Every project is architected with RLS, encrypted storage, HTTPS, CSP headers, and Zod input validation by default. We treat security as a baseline, not an optional extra." },
  { question: "Do you have experience with regulated industries?", answer: "Yes. Credit Intelligence and Sivam Loan are built for financial institutions with regulatory audit trails. We understand compliance requirements in fintech and can design for other regulated sectors." },
  { question: "What is your policy on scope changes?", answer: "We handle scope changes transparently. Minor adjustments are absorbed within reason. Significant scope changes are discussed openly, documented, and priced fairly before work begins." },
  { question: "Can I speak with a past client?", answer: "For enterprise engagements, we can arrange reference calls with past clients who have consented to be references. Ask us during the proposal phase." },
  { question: "How do you handle project delays?", answer: "We communicate proactively — if we see a risk to the timeline, you hear about it before it becomes a problem. We don't hide delays." },
  { question: "What if I need emergency support after launch?", answer: "Clients on a maintenance retainer have a dedicated response channel. For non-retainer clients, we provide best-effort support and can arrange emergency support contracts." },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${i < rating ? "fill-amber-400 text-amber-400" : "fill-gray-200 text-gray-200 dark:fill-gray-700 dark:text-gray-700"}`}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

export default function TrustPage() {
  return (
    <>
      <FAQJsonLd items={trustFAQ} />
      <BreadcrumbJsonLd items={[{ name: "Home", url: "/" }, { name: "Trust Center", url: "/trust" }]} />

      {/* Hero */}
      <section className="pt-32 pb-16 bg-[var(--color-bg)]">
        <div className="container-base max-w-3xl">
          <SectionLabel className="mb-4">Trust Center</SectionLabel>
          <h1 className="text-4xl sm:text-5xl font-bold text-[var(--color-text-primary)] mb-5 leading-tight">
            Why Businesses<br />
            <span className="gradient-text">Trust KaSar Tech</span>
          </h1>
          <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed">
            Trust is earned through consistent quality, honest communication, and results that speak for themselves. Here&apos;s everything you need to make an informed decision.
          </p>
        </div>
      </section>

      {/* Reviews */}
      <section aria-labelledby="reviews-heading" className="section-padding bg-[var(--color-bg-secondary)]">
        <div className="container-base">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
            <div>
              <SectionLabel className="mb-3">Client Reviews</SectionLabel>
              <h2 id="reviews-heading" className="text-2xl sm:text-3xl font-bold text-[var(--color-text-primary)]">
                What Our Clients Say
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" aria-hidden="true" />
                ))}
              </div>
              <span className="text-sm font-semibold text-[var(--color-text-primary)]">5.0</span>
              <span className="text-sm text-[var(--color-text-muted)]">({reviews.length} reviews)</span>
            </div>
          </div>

          <ul className="grid grid-cols-1 md:grid-cols-2 gap-5" aria-label="Client reviews">
            {reviews.map((review) => (
              <li key={review.id}>
                <Card className="h-full flex flex-col">
                  <div className="flex items-start justify-between mb-3">
                    <StarRating rating={review.rating} />
                    {review.productId && (
                      <span className="text-xs font-medium text-[var(--color-brand-teal)] bg-[var(--color-teal-tint)] px-2 py-0.5 rounded-full">
                        {review.productId.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())}
                      </span>
                    )}
                  </div>
                  <blockquote className="flex-1 text-sm text-[var(--color-text-secondary)] leading-relaxed italic mb-4">
                    &quot;{review.text}&quot;
                  </blockquote>
                  <footer className="border-t border-[var(--color-border)] pt-3">
                    <p className="font-semibold text-sm text-[var(--color-text-primary)]">{review.reviewerName}</p>
                    <p className="text-xs text-[var(--color-text-muted)]">{review.reviewerRole}, {review.reviewerCompany}</p>
                    <time className="text-xs text-[var(--color-text-muted)]">{new Date(review.date).toLocaleDateString("en-IN", { year: "numeric", month: "long" })}</time>
                  </footer>
                </Card>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Why Choose */}
      <section aria-labelledby="differentiators-heading" className="section-padding bg-[var(--color-bg)]">
        <div className="container-base">
          <div className="text-center mb-12">
            <SectionLabel align="center" className="mb-4">Why Choose KaSar Tech</SectionLabel>
            <h2 id="differentiators-heading" className="text-2xl sm:text-3xl font-bold text-[var(--color-text-primary)]">
              Five Reasons Clients Stay
            </h2>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5" aria-label="Differentiators">
            {differentiators.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.title}>
                  <Card className="h-full">
                    <div className="h-10 w-10 rounded-[var(--radius-md)] bg-[var(--color-teal-tint)] flex items-center justify-center mb-4">
                      <Icon className="h-5 w-5 text-[var(--color-brand-teal)]" aria-hidden="true" />
                    </div>
                    <h3 className="font-bold text-[var(--color-text-primary)] mb-2">{item.title}</h3>
                    <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">{item.description}</p>
                  </Card>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Security */}
      <section aria-labelledby="security-heading" className="section-padding bg-[var(--color-bg-secondary)]">
        <div className="container-base">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <SectionLabel className="mb-4">Security Practices</SectionLabel>
              <h2 id="security-heading" className="text-2xl sm:text-3xl font-bold text-[var(--color-text-primary)] mb-5">
                Security By Default
              </h2>
              <p className="text-[var(--color-text-secondary)] mb-6 leading-relaxed">
                Security is not an optional feature at KaSar Tech — it is part of every project&apos;s baseline. Every application we build ships with the following practices in place.
              </p>
              <ul className="space-y-4" aria-label="Security practices">
                {securityItems.map((item) => (
                  <li key={item.label} className="flex items-start gap-3 p-4 rounded-[var(--radius-lg)] bg-[var(--color-surface)] border border-[var(--color-border)]">
                    <Shield className="h-5 w-5 text-[var(--color-brand-teal)] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-sm text-[var(--color-text-primary)]">{item.label}</p>
                      <p className="text-xs text-[var(--color-text-secondary)] mt-1">{item.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <SectionLabel className="mb-4">Quality Assurance</SectionLabel>
              <h2 className="text-2xl sm:text-3xl font-bold text-[var(--color-text-primary)] mb-5">
                Our QA Standards
              </h2>
              <p className="text-[var(--color-text-secondary)] mb-6 leading-relaxed">
                Every project goes through a rigorous quality process before any code reaches production. We don&apos;t manually skip steps under deadline pressure.
              </p>
              <ul className="space-y-4" aria-label="Quality assurance practices">
                {qualityItems.map((item) => (
                  <li key={item.label} className="flex items-start gap-3 p-4 rounded-[var(--radius-lg)] bg-[var(--color-surface)] border border-[var(--color-border)]">
                    <CheckCircle className="h-5 w-5 text-[var(--color-brand-teal)] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-sm text-[var(--color-text-primary)]">{item.label}</p>
                      <p className="text-xs text-[var(--color-text-secondary)] mt-1">{item.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Performance Metrics */}
      <section aria-labelledby="metrics-heading" className="section-padding bg-[var(--color-bg)]">
        <div className="container-base max-w-4xl">
          <div className="text-center mb-10">
            <SectionLabel align="center" className="mb-4">Performance Metrics</SectionLabel>
            <h2 id="metrics-heading" className="text-2xl sm:text-3xl font-bold text-[var(--color-text-primary)]">
              Standards We Hold Ourselves To
            </h2>
          </div>
          <div className="overflow-x-auto rounded-[var(--radius-xl)] border border-[var(--color-border)]">
            <table className="w-full text-sm" aria-label="Performance standards">
              <thead>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
                  <th scope="col" className="text-left px-5 py-3.5 font-semibold text-[var(--color-text-muted)] text-xs uppercase tracking-wider">Metric</th>
                  <th scope="col" className="text-left px-5 py-3.5 font-semibold text-[var(--color-brand-teal)] text-xs uppercase tracking-wider">Our Standard</th>
                  <th scope="col" className="text-left px-5 py-3.5 font-semibold text-[var(--color-text-muted)] text-xs uppercase tracking-wider">Applied To</th>
                </tr>
              </thead>
              <tbody>
                {performanceMetrics.map((row, i) => (
                  <tr key={row.metric} className={`border-b border-[var(--color-border)] last:border-0 ${i % 2 === 0 ? "bg-[var(--color-surface)]" : "bg-[var(--color-bg-secondary)]"}`}>
                    <td className="px-5 py-3.5 font-medium text-[var(--color-text-primary)]">{row.metric}</td>
                    <td className="px-5 py-3.5 font-bold text-[var(--color-brand-teal)]">{row.value}</td>
                    <td className="px-5 py-3.5 text-[var(--color-text-muted)]">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="trust-faq-heading" className="section-padding bg-[var(--color-bg-secondary)]">
        <div className="container-base max-w-2xl">
          <div className="text-center mb-8">
            <SectionLabel align="center" className="mb-4">Common Questions</SectionLabel>
            <h2 id="trust-faq-heading" className="text-2xl sm:text-3xl font-bold text-[var(--color-text-primary)]">
              Answers Before You Ask
            </h2>
          </div>
          <Accordion items={trustFAQ} />
        </div>
      </section>

      <CTABanner
        headline="Ready to Start?"
        subtext="We respond within 24 business hours. No commitment required."
        primaryLabel="Contact Us"
        primaryHref="/contact"
        secondaryLabel="See Our Work"
        secondaryHref="/case-studies"
      />
    </>
  );
}
