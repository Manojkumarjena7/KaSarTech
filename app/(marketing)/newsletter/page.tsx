import type { Metadata } from "next";
import { Mail, Sparkles, TrendingUp, Code2 } from "lucide-react";
import { SectionLabel } from "@/components/sections/SectionLabel";
import { Card } from "@/components/ui/Card";
import { NewsletterStrip } from "@/components/sections/NewsletterStrip";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Newsletter",
  openGraph: { title: "Newsletter | KaSar Tech", description: "Automation insights, AI developments, product updates, and startup stories — delivered monthly." },
  description: "Subscribe to the KaSar Tech newsletter — automation insights, AI developments, product updates, and startup stories, delivered monthly.",
  alternates: { canonical: `${SITE_URL}/newsletter` },
};

const benefits = [
  { icon: Code2, title: "Engineering Insights", description: "Real lessons from building production software — automation testing, AI integration, and architecture decisions." },
  { icon: TrendingUp, title: "Product Updates", description: "Be the first to know about new features in Credit Intelligence, Cafe QR, DigiHub, and our other products." },
  { icon: Sparkles, title: "AI & Automation Trends", description: "Curated thinking on where AI-powered software and automation testing are heading next." },
];

export default function NewsletterPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", url: "/" }, { name: "Newsletter", url: "/newsletter" }]} />

      <section className="pt-32 pb-20 bg-[var(--color-bg)] min-h-[70vh] flex items-center">
        <div className="container-base max-w-2xl text-center">
          <div className="h-16 w-16 rounded-full bg-[var(--color-teal-tint)] flex items-center justify-center mx-auto mb-6">
            <Mail className="h-8 w-8 text-[var(--color-brand-teal)]" aria-hidden="true" />
          </div>
          <SectionLabel align="center" className="mb-4">Newsletter</SectionLabel>
          <h1 className="text-4xl sm:text-5xl font-bold text-[var(--color-text-primary)] mb-5 leading-tight">
            Stay Ahead<br />
            <span className="gradient-text">of the Curve</span>
          </h1>
          <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed mb-10">
            One thoughtful email a month — automation insights, AI developments, product updates, and honest startup stories. No spam, ever.
          </p>

          <div className="flex justify-center mb-12">
            <NewsletterStrip />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
            {benefits.map((b) => {
              const Icon = b.icon;
              return (
                <Card key={b.title} className="p-5">
                  <div className="h-9 w-9 rounded-[var(--radius-md)] bg-[var(--color-teal-tint)] flex items-center justify-center mb-3">
                    <Icon className="h-4.5 w-4.5 text-[var(--color-brand-teal)]" aria-hidden="true" />
                  </div>
                  <h3 className="font-semibold text-sm text-[var(--color-text-primary)] mb-1.5">{b.title}</h3>
                  <p className="text-xs text-[var(--color-text-secondary)] leading-relaxed">{b.description}</p>
                </Card>
              );
            })}
          </div>

          <p className="text-xs text-[var(--color-text-muted)] mt-10">
            We respect your inbox. Unsubscribe anytime with a single click.
          </p>
        </div>
      </section>
    </>
  );
}
