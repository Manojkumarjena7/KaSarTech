import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Laptop, BookOpen, Zap, Target } from "lucide-react";
import { SectionLabel } from "@/components/sections/SectionLabel";
import { CTABanner } from "@/components/sections/CTABanner";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Careers",
  openGraph: { title: "Careers | KaSar Tech", description: "Join KaSar Tech — a remote-first software company building AI applications, SaaS platforms, and automation testing solutions." },
  description: "Join KaSar Tech — a remote-first software company building AI applications, SaaS platforms, and automation testing solutions. Submit your resume for future openings.",
  alternates: { canonical: `${SITE_URL}/careers` },
};

const culturePillars = [
  {
    icon: Laptop,
    title: "Remote-First",
    description: "Work from anywhere. We are async-friendly by default and judge output, not attendance.",
  },
  {
    icon: BookOpen,
    title: "Learning Culture",
    description: "We invest in continuous growth. Engineers here work on real problems with modern tools — not legacy maintenance treadmills.",
  },
  {
    icon: Zap,
    title: "Ship Fast, Ship Right",
    description: "We value velocity without sacrificing quality. We move quickly because our processes are good — not because we skip them.",
  },
  {
    icon: Target,
    title: "Ownership Mindset",
    description: "Every team member operates like a founder. You own your work from design to deployment — no handoff chains.",
  },
];

const hiringSteps = [
  { step: "01", title: "Application", description: "Submit your resume and a short note about why KaSar Tech — no lengthy cover letters required." },
  { step: "02", title: "Screen Call", description: "A 30-minute introduction call with a founder. Casual, honest, and two-way — you interview us too." },
  { step: "03", title: "Technical Assessment", description: "A take-home or live task relevant to the role. We respect your time — nothing that takes more than 3 hours." },
  { step: "04", title: "Founder Interview", description: "A conversation about values, vision, and how you'd work at KaSar Tech." },
  { step: "05", title: "Offer", description: "Compensation, role scope, and expectations discussed openly — no games." },
];

const roleInterests = [
  { value: "frontend", label: "Frontend Engineer" },
  { value: "backend", label: "Backend Engineer" },
  { value: "fullstack", label: "Full-Stack Engineer" },
  { value: "qa", label: "QA / Automation Engineer" },
  { value: "design", label: "UI/UX Designer" },
  { value: "product", label: "Product Manager" },
  { value: "devops", label: "DevOps / Cloud Engineer" },
  { value: "other", label: "Other" },
];

export default function CareersPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", url: "/" }, { name: "Careers", url: "/careers" }]} />

      {/* Hero */}
      <section className="pt-32 pb-16 bg-[var(--color-bg)]">
        <div className="container-base max-w-3xl">
          <SectionLabel className="mb-4">Careers</SectionLabel>
          <h1 className="text-4xl sm:text-5xl font-bold text-[var(--color-text-primary)] mb-5 leading-tight">
            Build the Future<br />
            <span className="gradient-text">With Us</span>
          </h1>
          <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed">
            KaSar Tech is a growing software product company. We&apos;re building AI applications, SaaS platforms, and automation tools that real businesses rely on. If you want to build things that matter — with people who care about craft — this is the place.
          </p>
        </div>
      </section>

      {/* Culture */}
      <section aria-labelledby="culture-heading" className="section-padding bg-[var(--color-bg-secondary)]">
        <div className="container-base">
          <div className="text-center mb-12">
            <SectionLabel align="center" className="mb-4">Life at KaSar Tech</SectionLabel>
            <h2 id="culture-heading" className="text-2xl sm:text-3xl font-bold text-[var(--color-text-primary)]">
              How We Work
            </h2>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5" aria-label="Company culture pillars">
            {culturePillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <li key={pillar.title}>
                  <Card className="h-full text-center p-6">
                    <div className="h-12 w-12 rounded-[var(--radius-lg)] bg-gradient-to-br from-teal-400 to-blue-500 flex items-center justify-center mx-auto mb-4">
                      <Icon className="h-6 w-6 text-white" aria-hidden="true" />
                    </div>
                    <h3 className="font-bold text-[var(--color-text-primary)] mb-2">{pillar.title}</h3>
                    <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">{pillar.description}</p>
                  </Card>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Hiring Process */}
      <section aria-labelledby="process-heading" className="section-padding bg-[var(--color-bg)]">
        <div className="container-base max-w-2xl">
          <div className="text-center mb-10">
            <SectionLabel align="center" className="mb-4">Hiring Process</SectionLabel>
            <h2 id="process-heading" className="text-2xl sm:text-3xl font-bold text-[var(--color-text-primary)]">
              What to Expect
            </h2>
            <p className="text-[var(--color-text-secondary)] mt-3 text-sm">
              Our process is fast, respectful, and transparent. We make hiring decisions within 2 weeks.
            </p>
          </div>
          <ol className="space-y-4" aria-label="Hiring process steps">
            {hiringSteps.map((step) => (
              <li key={step.step} className="flex items-start gap-4 p-5 rounded-[var(--radius-lg)] bg-[var(--color-bg-secondary)] border border-[var(--color-border)]">
                <div className="h-10 w-10 rounded-full bg-[var(--color-brand-teal)] flex items-center justify-center shrink-0 text-white font-black text-sm">
                  {step.step}
                </div>
                <div>
                  <h3 className="font-bold text-[var(--color-text-primary)]">{step.title}</h3>
                  <p className="text-sm text-[var(--color-text-secondary)] mt-1 leading-relaxed">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Open Positions */}
      <section aria-labelledby="positions-heading" className="section-padding bg-[var(--color-bg-secondary)]">
        <div className="container-base max-w-2xl">
          <div className="text-center mb-8">
            <SectionLabel align="center" className="mb-4">Open Positions</SectionLabel>
            <h2 id="positions-heading" className="text-2xl font-bold text-[var(--color-text-primary)]">
              Current Openings
            </h2>
          </div>
          <Card className="text-center p-10">
            <div className="h-14 w-14 rounded-full bg-[var(--color-bg-tertiary)] flex items-center justify-center mx-auto mb-4">
              <Target className="h-7 w-7 text-[var(--color-text-muted)]" aria-hidden="true" />
            </div>
            <h3 className="font-bold text-lg text-[var(--color-text-primary)] mb-2">
              No Active Openings Right Now
            </h3>
            <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed max-w-sm mx-auto mb-6">
              We&apos;re not actively hiring, but we&apos;re always interested in exceptional people. If you&apos;re a strong fit for KaSar Tech, we&apos;d love to hear from you.
            </p>
            <Button asChild size="md">
              <Link href="#submit-resume">Submit Your Resume</Link>
            </Button>
          </Card>
        </div>
      </section>

      {/* Submit Resume */}
      <section id="submit-resume" aria-labelledby="resume-heading" className="section-padding bg-[var(--color-bg)]">
        <div className="container-base max-w-xl">
          <div className="text-center mb-8">
            <SectionLabel align="center" className="mb-4">Get in Touch</SectionLabel>
            <h2 id="resume-heading" className="text-2xl font-bold text-[var(--color-text-primary)]">
              Think You&apos;d Be a Great Fit?
            </h2>
            <p className="text-[var(--color-text-secondary)] mt-3 text-sm">
              Drop us a note with your background and the type of role you&apos;re interested in. We keep all submissions on file for future openings.
            </p>
          </div>

          <Card>
            <form
              action="/api/contact"
              method="post"
              className="space-y-5"
              aria-label="Resume submission form"
            >
              <input type="hidden" name="type" value="career" />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="career-name" className="text-sm font-medium text-[var(--color-text-primary)]">
                    Full Name <span className="text-red-500" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="career-name"
                    name="fullName"
                    type="text"
                    required
                    placeholder="Your name"
                    className="h-10 px-3.5 rounded-[var(--radius-md)] text-sm bg-[var(--color-bg-secondary)] text-[var(--color-text-primary)] border border-[var(--color-border)] hover:border-[var(--color-border-strong)] focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-teal)] focus:border-transparent transition-all placeholder:text-[var(--color-text-muted)]"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="career-email" className="text-sm font-medium text-[var(--color-text-primary)]">
                    Email <span className="text-red-500" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="career-email"
                    name="email"
                    type="email"
                    required
                    placeholder="your@email.com"
                    className="h-10 px-3.5 rounded-[var(--radius-md)] text-sm bg-[var(--color-bg-secondary)] text-[var(--color-text-primary)] border border-[var(--color-border)] hover:border-[var(--color-border-strong)] focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-teal)] focus:border-transparent transition-all placeholder:text-[var(--color-text-muted)]"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="career-role" className="text-sm font-medium text-[var(--color-text-primary)]">
                  Role Interest
                </label>
                <select
                  id="career-role"
                  name="serviceInterest"
                  className="h-10 px-3.5 rounded-[var(--radius-md)] text-sm bg-[var(--color-bg-secondary)] text-[var(--color-text-primary)] border border-[var(--color-border)] hover:border-[var(--color-border-strong)] focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-teal)] focus:border-transparent transition-all appearance-none"
                >
                  <option value="">Select a role...</option>
                  {roleInterests.map((r) => (
                    <option key={r.value} value={r.value}>{r.label}</option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="career-note" className="text-sm font-medium text-[var(--color-text-primary)]">
                  Tell Us About Yourself <span className="text-red-500" aria-hidden="true">*</span>
                </label>
                <textarea
                  id="career-note"
                  name="description"
                  required
                  rows={4}
                  placeholder="Brief background, what you've built, and why KaSar Tech..."
                  className="px-3.5 py-2.5 rounded-[var(--radius-md)] text-sm bg-[var(--color-bg-secondary)] text-[var(--color-text-primary)] border border-[var(--color-border)] hover:border-[var(--color-border-strong)] focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-teal)] focus:border-transparent transition-all resize-none placeholder:text-[var(--color-text-muted)]"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="career-portfolio" className="text-sm font-medium text-[var(--color-text-primary)]">
                  Portfolio or LinkedIn URL
                </label>
                <input
                  id="career-portfolio"
                  name="company"
                  type="url"
                  placeholder="https://..."
                  className="h-10 px-3.5 rounded-[var(--radius-md)] text-sm bg-[var(--color-bg-secondary)] text-[var(--color-text-primary)] border border-[var(--color-border)] hover:border-[var(--color-border-strong)] focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-teal)] focus:border-transparent transition-all placeholder:text-[var(--color-text-muted)]"
                />
              </div>

              <Button type="submit" size="lg" className="w-full">
                Submit Application
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>

              <p className="text-xs text-[var(--color-text-muted)] text-center">
                We review every submission and respond within 5 business days.
              </p>
            </form>
          </Card>
        </div>
      </section>

      <CTABanner
        headline="Not Looking for a Job?"
        subtext="If you're looking to hire KaSar Tech for a project instead, let's talk about that."
        primaryLabel="Start a Project"
        primaryHref="/contact"
        secondaryLabel="See Our Work"
        secondaryHref="/case-studies"
      />
    </>
  );
}
