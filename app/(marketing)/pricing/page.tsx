import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle, ArrowRight } from "lucide-react";
import { SectionLabel } from "@/components/sections/SectionLabel";
import { Button } from "@/components/ui/Button";
import { Accordion } from "@/components/ui/Accordion";
import { BreadcrumbJsonLd, FAQJsonLd } from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Pricing",
  openGraph: { title: "Pricing | KaSar Tech", description: "Starter, Growth, and Enterprise tiers. All projects are custom-scoped. Book a free 30-minute consultation." },
  description: "KaSar Tech pricing — Starter, Growth, and Enterprise tiers. All projects are custom-scoped. Book a free 30-minute consultation to get a quote.",
  alternates: { canonical: `${SITE_URL}/pricing` },
};

const tiers = [
  {
    name: "Starter",
    tagline: "For startups and small businesses",
    scope: "Website, MVP, or small product build",
    timeline: "2–6 weeks",
    team: "1–2 engineers",
    support: "Email support",
    cta: "Book Consultation",
    href: "/contact?tier=starter",
    featured: false,
    includes: [
      "Full code ownership — no lock-in",
      "Production-quality TypeScript codebase",
      "Responsive design across all devices",
      "Basic SEO and metadata setup",
      "Contact form with email notifications",
      "30-day post-launch warranty",
      "Full handover with documentation",
    ],
  },
  {
    name: "Growth",
    tagline: "For growing companies",
    scope: "Full product build or significant feature expansion",
    timeline: "6–16 weeks",
    team: "2–4 engineers",
    support: "Priority email + chat",
    cta: "Book Consultation",
    href: "/contact?tier=growth",
    featured: true,
    includes: [
      "Everything in Starter",
      "Supabase database and authentication",
      "Admin dashboard or client portal",
      "Automated test suite (unit + E2E)",
      "Lighthouse CI score enforcement",
      "Performance and accessibility audits",
      "Deployment pipeline (GitHub Actions + Vercel)",
      "3-month post-launch support retainer option",
    ],
  },
  {
    name: "Enterprise",
    tagline: "For large organisations",
    scope: "Custom platform, enterprise integration, or multi-product build",
    timeline: "16+ weeks",
    team: "Dedicated engineering team",
    support: "Dedicated account manager",
    cta: "Contact Sales",
    href: "/contact?tier=enterprise",
    featured: false,
    includes: [
      "Everything in Growth",
      "Enterprise security review and hardening",
      "SSO and LDAP integration",
      "On-premise deployment option",
      "SLA-backed uptime guarantee",
      "Custom reporting and analytics",
      "Quarterly architecture reviews",
      "Long-term maintenance contract",
    ],
  },
];

const addOns = [
  { name: "Ongoing Maintenance", description: "Monthly dependency updates, security patches, and minor feature additions" },
  { name: "SEO Optimisation", description: "Structured data, Core Web Vitals tuning, and content strategy support" },
  { name: "Analytics Dashboard", description: "Custom GA4 event tracking and reporting setup" },
  { name: "Automation Testing", description: "Playwright test suite for your critical user flows" },
  { name: "AI Integration", description: "Add an AI chatbot, document analysis, or LLM-powered feature to an existing product" },
  { name: "Design System", description: "Full Figma design system with component library and brand tokens" },
];

const pricingFAQ = [
  {
    question: "How do you price projects if you don't publish rates?",
    answer: "Every project is different — complexity, timeline, team size, and ongoing support requirements all affect the cost. After a free 30-minute discovery call, we provide a detailed proposal with a fixed project price. No hourly billing surprises.",
  },
  {
    question: "Do you offer payment plans or milestone-based billing?",
    answer: "Yes. We typically structure payments as 40% upfront, 40% at mid-project milestone, and 20% on delivery. For larger projects, we can adjust this to align with your financial planning.",
  },
  {
    question: "What is included in the standard project delivery?",
    answer: "Every project includes: full code ownership, complete Git repository access, deployment to your infrastructure, a 30-day post-launch warranty, and a handover session with written documentation.",
  },
  {
    question: "How long does a typical project take?",
    answer: "A standard marketing website takes 3–5 weeks. An MVP or web application typically takes 8–12 weeks. Enterprise platforms are scoped individually. We publish a timeline estimate in every proposal before work begins.",
  },
  {
    question: "Do you work with international clients?",
    answer: "Yes. We work with clients across India, the UK, the US, and Southeast Asia. We accept international bank transfers and can invoice in INR, USD, or GBP.",
  },
  {
    question: "What if the scope changes during the project?",
    answer: "Small adjustments are absorbed within reason. Significant scope changes are discussed openly, documented, and priced fairly before we begin the additional work. We don't surprise you with invoices.",
  },
];

export default function PricingPage() {
  return (
    <>
      <FAQJsonLd items={pricingFAQ} />
      <BreadcrumbJsonLd items={[{ name: "Home", url: "/" }, { name: "Pricing", url: "/pricing" }]} />

      {/* Hero */}
      <section className="pt-32 pb-16 bg-[var(--color-bg)]">
        <div className="container-base max-w-3xl text-center">
          <SectionLabel align="center" className="mb-4">Pricing</SectionLabel>
          <h1 className="text-4xl sm:text-5xl font-bold text-[var(--color-text-primary)] mb-5 leading-tight">
            Simple, Transparent Pricing
          </h1>
          <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed max-w-xl mx-auto">
            No fixed price lists. Every project is custom-scoped after a free discovery call. The tiers below indicate scope and support level — not a menu to order from.
          </p>
          <p className="mt-4 text-sm text-[var(--color-brand-teal)] font-medium">
            All projects are quoted as fixed-price after a free 30-minute consultation.
          </p>
        </div>
      </section>

      {/* Pricing Tiers */}
      <section aria-labelledby="tiers-heading" className="section-padding bg-[var(--color-bg-secondary)]">
        <div className="container-base">
          <h2 id="tiers-heading" className="sr-only">Pricing tiers</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
            {tiers.map((tier) => (
              <div
                key={tier.name}
                className={`relative rounded-[var(--radius-xl)] border transition-all ${
                  tier.featured
                    ? "border-[var(--color-brand-teal)] shadow-[var(--shadow-xl)] shadow-teal-500/10 bg-[var(--color-surface)]"
                    : "border-[var(--color-border)] bg-[var(--color-surface)]"
                }`}
              >
                {tier.featured && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-[var(--color-brand-teal)] text-white">
                      Most Popular
                    </span>
                  </div>
                )}

                {tier.featured && (
                  <div className="h-1 rounded-t-[var(--radius-xl)] bg-gradient-to-r from-[var(--color-brand-teal)] to-[var(--color-brand-blue)]" aria-hidden="true" />
                )}

                <div className="p-8">
                  <h3 className="text-xl font-bold text-[var(--color-text-primary)]">{tier.name}</h3>
                  <p className="text-sm text-[var(--color-text-secondary)] mt-1 mb-4">{tier.tagline}</p>

                  <div className="py-4 border-y border-[var(--color-border)] mb-6 space-y-2">
                    {[
                      { label: "Scope", value: tier.scope },
                      { label: "Timeline", value: tier.timeline },
                      { label: "Team", value: tier.team },
                      { label: "Support", value: tier.support },
                    ].map((item) => (
                      <div key={item.label} className="flex items-start gap-2 text-sm">
                        <span className="font-semibold text-[var(--color-text-primary)] w-20 shrink-0">{item.label}</span>
                        <span className="text-[var(--color-text-secondary)]">{item.value}</span>
                      </div>
                    ))}
                  </div>

                  <div className="text-center mb-6">
                    <p className="text-2xl font-black text-[var(--color-text-primary)]">Custom Quote</p>
                    <p className="text-xs text-[var(--color-text-muted)] mt-1">After a free 30-min consultation</p>
                  </div>

                  <Button
                    asChild
                    size="lg"
                    variant={tier.featured ? "primary" : "secondary"}
                    className="w-full mb-6"
                  >
                    <Link href={tier.href}>{tier.cta}</Link>
                  </Button>

                  <ul className="space-y-2.5" aria-label={`${tier.name} tier features`}>
                    {tier.includes.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle className="h-4 w-4 text-[var(--color-brand-teal)] shrink-0 mt-0.5" aria-hidden="true" />
                        <span className="text-sm text-[var(--color-text-secondary)]">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What's Always Included */}
      <section aria-labelledby="always-included-heading" className="section-padding bg-[var(--color-bg)]">
        <div className="container-base max-w-3xl">
          <div className="text-center mb-10">
            <SectionLabel align="center" className="mb-4">Always Included</SectionLabel>
            <h2 id="always-included-heading" className="text-2xl sm:text-3xl font-bold text-[var(--color-text-primary)]">
              Standard on Every Project
            </h2>
            <p className="text-[var(--color-text-secondary)] mt-3 text-sm">
              Regardless of tier, every KaSar Tech project ships with these non-negotiables.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { title: "Full Code Ownership", desc: "The entire codebase is yours. We transfer everything — no lock-in, no hidden licences." },
              { title: "Full Documentation", desc: "Technical documentation, environment setup guide, and deployment runbook included." },
              { title: "Handover Session", desc: "A live walkthrough of the codebase and deployment with your team before project close." },
              { title: "30-Day Warranty", desc: "We fix any bugs that appear in the first 30 days post-launch at no additional cost." },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-3 p-4 rounded-[var(--radius-lg)] bg-[var(--color-bg-secondary)] border border-[var(--color-border)]">
                <CheckCircle className="h-5 w-5 text-[var(--color-brand-teal)] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-sm text-[var(--color-text-primary)]">{item.title}</p>
                  <p className="text-xs text-[var(--color-text-secondary)] mt-1">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Add-ons */}
      <section aria-labelledby="addons-heading" className="section-padding bg-[var(--color-bg-secondary)]">
        <div className="container-base max-w-3xl">
          <div className="mb-8">
            <SectionLabel className="mb-4">Optional Add-ons</SectionLabel>
            <h2 id="addons-heading" className="text-2xl font-bold text-[var(--color-text-primary)]">
              Extend Your Project
            </h2>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4" aria-label="Project add-ons">
            {addOns.map((addon) => (
              <li key={addon.name} className="flex items-start gap-3 p-4 rounded-[var(--radius-lg)] bg-[var(--color-surface)] border border-[var(--color-border)]">
                <ArrowRight className="h-4 w-4 text-[var(--color-brand-teal)] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-sm text-[var(--color-text-primary)]">{addon.name}</p>
                  <p className="text-xs text-[var(--color-text-secondary)] mt-1">{addon.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="pricing-faq-heading" className="section-padding bg-[var(--color-bg)]">
        <div className="container-base max-w-2xl">
          <div className="text-center mb-8">
            <SectionLabel align="center" className="mb-4">FAQ</SectionLabel>
            <h2 id="pricing-faq-heading" className="text-2xl font-bold text-[var(--color-text-primary)]">
              Pricing Questions Answered
            </h2>
          </div>
          <Accordion items={pricingFAQ} />
        </div>
      </section>

      {/* Final CTA */}
      <section className="section-padding bg-[var(--color-bg-secondary)]">
        <div className="container-base max-w-xl text-center">
          <SectionLabel align="center" className="mb-4">Get a Quote</SectionLabel>
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--color-text-primary)] mb-4">
            Ready to Talk Numbers?
          </h2>
          <p className="text-[var(--color-text-secondary)] mb-8">
            Book a free 30-minute consultation. We&apos;ll listen to what you&apos;re building and give you an honest estimate — no fluff, no pressure.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg">
              <Link href="/contact">
                Book a Free Consultation
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link href="/case-studies">See Our Work First</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
