import type { Metadata } from "next";
import { User, Linkedin, CheckCircle } from "lucide-react";
import { SectionLabel } from "@/components/sections/SectionLabel";
import { CTABanner } from "@/components/sections/CTABanner";
import { Card } from "@/components/ui/Card";
import { PersonJsonLd, BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { teamMembers } from "@/lib/data/team";
import { SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About",
  openGraph: { title: "About | KaSar Tech", description: "Learn about KaSar Tech — our story, mission, founders Manoj Kumar Jena and Bipul Jena, core values, and the 5-year vision for a global software product company." },
  description: `Learn about KaSar Tech — our story, mission, founders Manoj Kumar Jena and Bipul Jena, core values, and the 5-year vision for a global software product company.`,
  alternates: { canonical: `${SITE_URL}/about` },
};

const values = [
  { icon: CheckCircle, title: "Craft", description: "We obsess over the quality of what we build — every line of code, every pixel, every interaction." },
  { icon: CheckCircle, title: "Speed", description: "We value velocity without sacrificing correctness. Ship fast, ship right." },
  { icon: CheckCircle, title: "Honesty", description: "Transparent communication with every client, at every stage. No surprises." },
  { icon: CheckCircle, title: "Impact", description: "We measure success by the real-world difference our software makes — not by deliverable checkboxes." },
];

const timeline = [
  { date: "2024  Q1", event: "KaSar Tech founded by Manoj Kumar Jena and Bipul Jena" },
  { date: "2024  Q2", event: "Credit Intelligence enters active development" },
  { date: "2024  Q3", event: "Sivam Loan and Cafe QR launched and live" },
  { date: "2024  Q4", event: "DigiHub and Automation Framework delivered" },
  { date: "2025  Q1", event: "AI Testing Platform announced; KaSar Tech website V1 launched" },
  { date: "2025  Q3", event: "Blog, Roadmap, and Careers pages go live (planned)" },
  { date: "2026+", event: "Client Portal, KaSar AI, and Enterprise Platform" },
];

export default function AboutPage() {
  return (
    <>
      {teamMembers.map((m) => (
        <PersonJsonLd key={m.id} name={m.name} role={m.role} linkedin={m.linkedinUrl} />
      ))}
      <BreadcrumbJsonLd items={[{ name: "Home", url: "/" }, { name: "About", url: "/about" }]} />

      {/* Hero */}
      <section className="pt-32 pb-16 bg-[var(--color-bg)]">
        <div className="container-base max-w-3xl">
          <SectionLabel className="mb-4">About KaSar Tech</SectionLabel>
          <h1 className="text-4xl sm:text-5xl font-bold text-[var(--color-text-primary)] mb-6 leading-tight">
            We build software.<br />
            We solve real problems.<br />
            <span className="gradient-text">We&apos;re just getting started.</span>
          </h1>
          <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed">
            KaSar Tech is a software product company founded in Odisha, India. We build AI applications, SaaS platforms, automation testing solutions, and enterprise software — not for a niche market, but for any business that needs better software to grow.
          </p>
        </div>
      </section>

      {/* Founder Story */}
      <section aria-labelledby="story-heading" className="section-padding bg-[var(--color-bg-secondary)]">
        <div className="container-base">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionLabel className="mb-4">Why We Started</SectionLabel>
              <h2 id="story-heading" className="text-3xl sm:text-4xl font-bold text-[var(--color-text-primary)] mb-6">
                The Honest Reason KaSar Tech Exists
              </h2>
              <div className="space-y-4 text-[var(--color-text-secondary)] leading-relaxed">
                <p>
                  We started KaSar Tech because we kept watching good businesses make bad software decisions — not because they didn&apos;t care, but because the options available to them were either too expensive, too generic, or too unreliable.
                </p>
                <p>
                  Enterprise agencies charge enterprise prices. Freelancers deliver inconsistent quality. Template-based shops ship the same website to everyone. None of these serve the businesses that actually need excellent software the most.
                </p>
                <p>
                  We wanted to build a company that brings production-grade engineering discipline to every project — whether that project is a ₹2 lakh website for a restaurant owner or a ₹50 lakh fintech platform for an NBFC. The quality standard doesn&apos;t change based on the invoice size.
                </p>
                <p>
                  That&apos;s the company we&apos;re building. It&apos;s early. We have a long way to go. But the products we&apos;ve shipped — and the clients who keep working with us — tell us we&apos;re on the right path.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="rounded-[var(--radius-xl)] bg-gradient-to-br from-teal-500/10 to-blue-500/10 border border-[color:var(--color-brand-teal)]/20 p-8">
                <blockquote className="text-lg font-medium text-[var(--color-text-primary)] leading-relaxed italic">
                  &quot;Great software should be accessible to every business — not just those with enterprise budgets.&quot;
                </blockquote>
                <p className="text-sm text-[var(--color-brand-teal)] font-semibold mt-4">— Manoj Kumar Jena, Founder & CEO</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section aria-labelledby="mission-heading" className="section-padding bg-[var(--color-brand-teal)]">
        <div className="container-base max-w-3xl text-center">
          <SectionLabel align="center" className="mb-4 text-teal-100 [&>span]:bg-teal-300">Mission</SectionLabel>
          <h2 id="mission-heading" className="text-2xl sm:text-3xl font-bold text-white mb-6 leading-tight">
            Eliminate complexity from business operations by delivering premium software products, reliable automation, and thoughtful AI experiences.
          </h2>
          <p className="text-teal-100 text-base leading-relaxed">
            Our 5-year vision is to become a globally recognized software product company — with AI-native products used by businesses across India and the world, and an engineering culture that attracts and grows exceptional talent.
          </p>
        </div>
      </section>

      {/* Values */}
      <section aria-labelledby="values-heading" className="section-padding bg-[var(--color-bg)]">
        <div className="container-base">
          <div className="text-center mb-12">
            <SectionLabel align="center" className="mb-4">Core Values</SectionLabel>
            <h2 id="values-heading" className="text-3xl sm:text-4xl font-bold text-[var(--color-text-primary)]">
              How We Think and Work
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <Card key={value.title} className="text-center p-6">
                  <div className="h-10 w-10 rounded-full bg-[var(--color-teal-tint)] flex items-center justify-center mx-auto mb-4">
                    <Icon className="h-5 w-5 text-[var(--color-brand-teal)]" aria-hidden="true" />
                  </div>
                  <h3 className="font-bold text-[var(--color-text-primary)] mb-2">{value.title}</h3>
                  <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">{value.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Founders Detail */}
      <section aria-labelledby="team-heading" className="section-padding bg-[var(--color-bg-secondary)]">
        <div className="container-base">
          <div className="text-center mb-12">
            <SectionLabel align="center" className="mb-4">The Founders</SectionLabel>
            <h2 id="team-heading" className="text-3xl sm:text-4xl font-bold text-[var(--color-text-primary)]">
              Meet the People Behind KaSar Tech
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {teamMembers.map((member) => (
              <Card key={member.id} className="p-8">
                <div className="flex items-start gap-5">
                  <div className="h-16 w-16 rounded-full bg-gradient-to-br from-teal-400 to-blue-500 flex items-center justify-center shrink-0">
                    <User className="h-8 w-8 text-white" aria-hidden="true" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-[var(--color-text-primary)] text-lg">{member.name}</h3>
                    <p className="text-sm text-[var(--color-brand-teal)] font-semibold mt-0.5 mb-3">{member.role}</p>
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {member.areas.map((area) => (
                        <span key={area} className="px-2 py-0.5 text-xs rounded-full bg-[var(--color-bg-tertiary)] text-[var(--color-text-muted)]">{area}</span>
                      ))}
                    </div>
                    <a href={member.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label={`${member.name} on LinkedIn`}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--color-text-muted)] hover:text-[var(--color-brand-teal)] transition-colors">
                      <Linkedin className="h-3.5 w-3.5" aria-hidden="true" /> LinkedIn
                    </a>
                  </div>
                </div>
                <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed mt-5">{member.bio}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section aria-labelledby="timeline-heading" className="section-padding bg-[var(--color-bg)]">
        <div className="container-base max-w-2xl">
          <div className="text-center mb-10">
            <SectionLabel align="center" className="mb-4">Company Timeline</SectionLabel>
            <h2 id="timeline-heading" className="text-3xl font-bold text-[var(--color-text-primary)]">
              Where We&apos;ve Been
            </h2>
          </div>
          <ol className="relative border-l-2 border-[var(--color-border)] pl-8 space-y-8" aria-label="Company milestones">
            {timeline.map((item, i) => (
              <li key={i} className="relative">
                <div className="absolute -left-[41px] top-0 h-4 w-4 rounded-full bg-[var(--color-brand-teal)] border-4 border-[var(--color-bg)]" aria-hidden="true" />
                <time className="text-xs font-bold text-[var(--color-brand-teal)] uppercase tracking-widest">{item.date}</time>
                <p className="mt-1 text-[var(--color-text-primary)] font-medium">{item.event}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CTABanner
        headline="Work With Us"
        subtext="Building something that needs the right technical partner? Let's talk."
        primaryLabel="Start a Conversation"
        primaryHref="/contact"
        secondaryLabel="See Our Products"
        secondaryHref="/products"
      />
    </>
  );
}
