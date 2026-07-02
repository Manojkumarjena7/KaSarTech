import type { Metadata } from "next";
import { SectionLabel } from "@/components/sections/SectionLabel";
import { CTABanner } from "@/components/sections/CTABanner";
import { Card } from "@/components/ui/Card";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { technologies } from "@/lib/data/technologies";
import { SITE_URL } from "@/lib/constants";
import type { TechCategory } from "@/types";

export const metadata: Metadata = {
  title: "Technologies",
  openGraph: { title: "Technologies | KaSar Tech", description: "Our complete technology stack — Next.js, React, TypeScript, Python, Supabase, Playwright, Claude, and more." },
  description: "KaSar Tech's complete technology stack — frontend, backend, database, cloud, testing, AI, design, and monitoring tools we use in production.",
  alternates: { canonical: `${SITE_URL}/technologies` },
};

const categories: { id: TechCategory; label: string; description: string }[] = [
  { id: "frontend", label: "Frontend", description: "UI libraries, frameworks, and styling tools" },
  { id: "backend", label: "Backend", description: "Server-side languages and frameworks" },
  { id: "database", label: "Database", description: "Data storage and retrieval systems" },
  { id: "cloud", label: "Cloud & Infrastructure", description: "Hosting, CI/CD, and container tools" },
  { id: "testing", label: "Testing & Automation", description: "Test frameworks and QA tools" },
  { id: "ai", label: "AI & Machine Learning", description: "LLM APIs and ML frameworks" },
  { id: "design", label: "Design", description: "UI design and prototyping tools" },
  { id: "monitoring", label: "Monitoring", description: "Observability and version control" },
];

const categoryColors: Record<TechCategory, string> = {
  frontend:   "from-blue-400 to-cyan-400",
  backend:    "from-green-400 to-teal-400",
  database:   "from-orange-400 to-amber-400",
  cloud:      "from-purple-400 to-indigo-400",
  testing:    "from-red-400 to-rose-400",
  ai:         "from-indigo-400 to-blue-400",
  design:     "from-pink-400 to-rose-400",
  monitoring: "from-teal-400 to-green-400",
};

const stackItems = [
  { label: "Framework", value: "Next.js 16" },
  { label: "UI Library", value: "React 19" },
  { label: "Language", value: "TypeScript 5" },
  { label: "Styling", value: "Tailwind CSS 4" },
  { label: "Animations", value: "Framer Motion" },
  { label: "Database", value: "Supabase" },
  { label: "Hosting", value: "Vercel" },
  { label: "AI", value: "Claude API" },
];

export default function TechnologiesPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", url: "/" }, { name: "Technologies", url: "/technologies" }]} />

      {/* Hero */}
      <section className="pt-32 pb-16 bg-[var(--color-bg)]">
        <div className="container-base max-w-3xl">
          <SectionLabel className="mb-4">Our Technology Stack</SectionLabel>
          <h1 className="text-4xl sm:text-5xl font-bold text-[var(--color-text-primary)] mb-5 leading-tight">
            Tools We Trust<br />
            <span className="gradient-text">In Production</span>
          </h1>
          <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed">
            We choose every tool for reliability, performance, and long-term maintainability — not because it&apos;s trending. This is the stack powering our products and our clients&apos; projects.
          </p>
        </div>
      </section>

      {/* Featured Stack */}
      <section aria-labelledby="featured-stack-heading" className="section-padding bg-[var(--color-bg-secondary)]">
        <div className="container-base max-w-3xl">
          <div className="mb-8">
            <SectionLabel className="mb-3">Featured</SectionLabel>
            <h2 id="featured-stack-heading" className="text-2xl font-bold text-[var(--color-text-primary)]">
              The Stack Powering This Website
            </h2>
            <p className="text-sm text-[var(--color-text-secondary)] mt-2">We eat our own cooking — this site is built with exactly what we use for clients.</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {stackItems.map((item) => (
              <div key={item.label} className="p-4 rounded-[var(--radius-lg)] bg-[var(--color-surface)] border border-[var(--color-border)] text-center">
                <p className="text-xs font-bold text-[var(--color-text-muted)] uppercase tracking-wider mb-1">{item.label}</p>
                <p className="font-semibold text-[var(--color-brand-teal)] text-sm">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full Stack by Category */}
      <section aria-labelledby="stack-heading" className="section-padding bg-[var(--color-bg)]">
        <div className="container-base">
          <div className="text-center mb-12">
            <SectionLabel align="center" className="mb-4">Complete Stack</SectionLabel>
            <h2 id="stack-heading" className="text-3xl font-bold text-[var(--color-text-primary)]">
              Every Tool We Use
            </h2>
          </div>

          <div className="space-y-12">
            {categories.map((cat) => {
              const catTechs = technologies.filter((t) => t.category === cat.id);
              if (catTechs.length === 0) return null;
              return (
                <div key={cat.id}>
                  <div className="flex items-center gap-3 mb-5">
                    <div className={`h-1.5 w-8 rounded-full bg-gradient-to-r ${categoryColors[cat.id]}`} aria-hidden="true" />
                    <div>
                      <h3 className="font-bold text-[var(--color-text-primary)]">{cat.label}</h3>
                      <p className="text-xs text-[var(--color-text-muted)]">{cat.description}</p>
                    </div>
                  </div>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4" aria-label={`${cat.label} technologies`}>
                    {catTechs.map((tech) => (
                      <li key={tech.id}>
                        <a
                          href={tech.docsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-teal)] rounded-[var(--radius-lg)]"
                          aria-label={`${tech.name} documentation`}
                        >
                          <Card className="h-full transition-all duration-150 group-hover:border-[color:var(--color-brand-teal)]/40 group-hover:shadow-[var(--shadow-md)]" padding="sm">
                            <div className="flex items-center gap-3 mb-2">
                              <div className={`h-8 w-8 rounded-[var(--radius-md)] bg-gradient-to-br ${categoryColors[cat.id]} flex items-center justify-center shrink-0`}>
                                <span className="text-white text-xs font-black">{tech.name.slice(0, 2).toUpperCase()}</span>
                              </div>
                              <p className="font-semibold text-sm text-[var(--color-text-primary)]">{tech.name}</p>
                            </div>
                            <p className="text-xs text-[var(--color-text-muted)] leading-relaxed">{tech.description}</p>
                          </Card>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section aria-labelledby="philosophy-heading" className="section-padding bg-[var(--color-bg-secondary)]">
        <div className="container-base max-w-3xl text-center">
          <SectionLabel align="center" className="mb-4">Our Philosophy</SectionLabel>
          <h2 id="philosophy-heading" className="text-3xl font-bold text-[var(--color-text-primary)] mb-6">How We Choose Tools</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
            {[
              { title: "Production Stability", description: "We evaluate tools by their production track record — not benchmarks or GitHub stars. If it hasn't survived real workloads, we don't ship it to clients." },
              { title: "Community & Longevity", description: "We choose tools with strong communities and clear long-term roadmaps. We avoid tools that could become abandonware two years after we recommend them." },
              { title: "Developer Experience", description: "Tools that are pleasant to work with produce better software. TypeScript, Tailwind, and Supabase make our engineers more productive — and that translates to better products." },
            ].map((item) => (
              <Card key={item.title} className="p-5">
                <h3 className="font-bold text-[var(--color-text-primary)] mb-2 text-sm">{item.title}</h3>
                <p className="text-xs text-[var(--color-text-secondary)] leading-relaxed">{item.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        headline="Want to Know Which Stack We'd Recommend?"
        subtext="Every project is different. Book a free consultation and we'll walk you through our recommendation."
        primaryLabel="Book a Consultation"
        primaryHref="/contact"
        secondaryLabel="See Our Services"
        secondaryHref="/services"
      />
    </>
  );
}
