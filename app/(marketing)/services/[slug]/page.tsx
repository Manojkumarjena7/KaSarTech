import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, CheckCircle, Monitor, Brain, TestTube2, Cloud, Building, Plug, Smartphone, Palette, Lightbulb, ServerCog } from "lucide-react";
import { SectionLabel } from "@/components/sections/SectionLabel";
import { CTABanner } from "@/components/sections/CTABanner";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Accordion } from "@/components/ui/Accordion";
import { BreadcrumbJsonLd, FAQJsonLd } from "@/components/seo/JsonLd";
import { services } from "@/lib/data/services";
import { products } from "@/lib/data/products";
import { SERVICE_SLUGS, SITE_URL } from "@/lib/constants";

export async function generateStaticParams() {
  return SERVICE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.id === slug);
  if (!service) return { title: "Service Not Found" };
  const desc = `${service.tagline} — KaSar Tech offers ${service.name.toLowerCase()} services using ${service.technologies.slice(0, 3).join(", ")}.`;
  return {
    title: service.name,
    description: desc,
    alternates: { canonical: `${SITE_URL}/services/${slug}` },
    openGraph: { title: `${service.name} | KaSar Tech`, description: desc },
  };
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Monitor, Brain, TestTube2, Cloud, Building, Plug, Smartphone, Palette, Lightbulb, ServerCog,
};

const lucideIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Zap: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>,
  Shield: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  RefreshCw: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>,
  Layers: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>,
  Lock: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>,
  Gauge: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2C6.5 2 2 6.5 2 12a10 10 0 0 0 10 10 10 10 0 0 0 10-10A10 10 0 0 0 12 2z"/><path d="M12 6v6l4 2"/></svg>,
  BookOpen: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>,
  Building2: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/></svg>,
  CreditCard: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>,
  BarChart3: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 20V10"/><path d="M12 20V4"/><path d="M6 20v-6"/></svg>,
  Server: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"/><rect x="2" y="14" width="20" height="8" rx="2" ry="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>,
  Handshake: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.42 4.58a5.4 5.4 0 0 0-7.65 0l-.77.78-.77-.78a5.4 5.4 0 0 0-7.65 0C1.46 6.7 1.33 10.28 4 13l8 8 8-8c2.67-2.72 2.54-6.3.42-8.42z"/></svg>,
  IndianRupee: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 3h12"/><path d="M6 8h12"/><path d="M6 13l8.5 8"/><path d="M6 13h3"/><path d="M9 13c6.667 0 6.667-10 0-10"/></svg>,
  Eye: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>,
  Lightbulb: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="9" y1="18" x2="15" y2="18"/><line x1="10" y1="22" x2="14" y2="22"/><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14"/></svg>,
  Target: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>,
  GraduationCap: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>,
  Microscope: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 18h8"/><path d="M3 22h18"/><path d="M14 22a7 7 0 1 0 0-14h-1"/><path d="M9 14h2"/><path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2z"/><path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3"/></svg>,
  Map: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></svg>,
  Shapes: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M8.3 10a.7.7 0 0 1-.626-1.079L11.4 3a.3.3 0 0 1 .512 0l3.726 5.921A.7.7 0 0 1 15.03 10z"/><rect x="13" y="13" width="7" height="7" rx="1"/><circle cx="6" cy="17" r="4"/></svg>,
  Wrench: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>,
  Smartphone: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>,
  Store: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l1-5h16l1 5"/><path d="M3 9a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1"/><path d="M5 10v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V10"/><path d="M9 10v11"/><path d="M15 10v11"/></svg>,
  Users: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
  FlaskConical: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2v6l3 8a2 2 0 0 1-2 3H9a2 2 0 0 1-2-3l3-8V2"/><path d="M6 2h12"/></svg>,
  LineChart: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>,
  AccessibilityIcon: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="16" cy="4" r="2"/><path d="m18 19 1-7-5.87.94"/><path d="m5 8 3-3 5.5 3-2.36 3.5"/><path d="M4.24 14.5a5 5 0 0 0 6.88 6"/><path d="M13.76 17.5a5 5 0 0 0-6.88-6"/></svg>,
  Grid: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>,
  CheckSquare: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>,
  Search: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
  Pen: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>,
  Code2: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/></svg>,
  FileText: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>,
  ClipboardList: (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="8" y="2" width="8" height="4" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/></svg>,
};

function getIcon(name: string): React.ComponentType<{ className?: string }> {
  return lucideIconMap[name] ?? lucideIconMap["Search"];
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find((s) => s.id === slug);
  if (!service) notFound();

  const ServiceIcon = iconMap[service.icon] ?? Monitor;
  const relatedProducts = products.filter((p) => service.relatedProductIds.includes(p.id));

  return (
    <>
      <FAQJsonLd items={service.faq} />
      <BreadcrumbJsonLd items={[
        { name: "Home", url: "/" },
        { name: "Services", url: "/services" },
        { name: service.name, url: `/services/${slug}` },
      ]} />

      {/* Hero */}
      <section className="pt-32 pb-16 bg-[var(--color-bg)]">
        <div className="container-base max-w-4xl">
          <div className="flex items-center gap-3 mb-5">
            <nav aria-label="Breadcrumb">
              <ol className="flex items-center gap-2 text-sm text-[var(--color-text-muted)]">
                <li><Link href="/" className="hover:text-[var(--color-brand-teal)] transition-colors">Home</Link></li>
                <li aria-hidden="true">/</li>
                <li><Link href="/services" className="hover:text-[var(--color-brand-teal)] transition-colors">Services</Link></li>
                <li aria-hidden="true">/</li>
                <li className="text-[var(--color-text-primary)]" aria-current="page">{service.name}</li>
              </ol>
            </nav>
          </div>
          <div className="flex items-start gap-5 mb-5">
            <div className="h-14 w-14 rounded-[var(--radius-lg)] bg-[var(--color-teal-tint)] border border-[color:var(--color-brand-teal)]/20 flex items-center justify-center shrink-0">
              <ServiceIcon className="h-7 w-7 text-[var(--color-brand-teal)]" aria-hidden="true" />
            </div>
            <div>
              <SectionLabel className="mb-2">Service</SectionLabel>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--color-text-primary)] leading-tight">{service.name}</h1>
            </div>
          </div>
          <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed max-w-2xl mb-8">{service.tagline}</p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Button asChild size="lg">
              <Link href={`/contact?service=${service.id}`}>Start This Project</Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link href="/pricing">View Pricing</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section aria-labelledby="overview-heading" className="section-padding bg-[var(--color-bg-secondary)]">
        <div className="container-base">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <SectionLabel className="mb-4">Overview</SectionLabel>
              <h2 id="overview-heading" className="text-2xl sm:text-3xl font-bold text-[var(--color-text-primary)] mb-5">
                What {service.name} Includes
              </h2>
              <p className="text-[var(--color-text-secondary)] mb-6 leading-relaxed">{service.description}</p>
              <ul className="space-y-3" aria-label="Service capabilities">
                {service.capabilities.map((cap) => (
                  <li key={cap} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-[var(--color-brand-teal)] shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="text-sm text-[var(--color-text-primary)]">{cap}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-4">
              <SectionLabel className="mb-4">Why KaSar Tech</SectionLabel>
              <h3 className="text-xl font-bold text-[var(--color-text-primary)] mb-4">Three Reasons We&apos;re Different</h3>
              {service.differentiators.map((diff) => {
                const DiffIcon = getIcon(diff.icon);
                return (
                  <div key={diff.title} className="flex items-start gap-4 p-4 rounded-[var(--radius-lg)] bg-[var(--color-surface)] border border-[var(--color-border)]">
                    <div className="h-9 w-9 rounded-[var(--radius-md)] bg-[var(--color-teal-tint)] flex items-center justify-center shrink-0">
                      <DiffIcon className="h-4 w-4 text-[var(--color-brand-teal)]" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-[var(--color-text-primary)]">{diff.title}</p>
                      <p className="text-xs text-[var(--color-text-secondary)] mt-1 leading-relaxed">{diff.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section aria-labelledby="process-heading" className="section-padding bg-[var(--color-bg)]">
        <div className="container-base max-w-3xl">
          <div className="text-center mb-10">
            <SectionLabel align="center" className="mb-4">Our Process</SectionLabel>
            <h2 id="process-heading" className="text-2xl sm:text-3xl font-bold text-[var(--color-text-primary)]">
              How We Deliver {service.name}
            </h2>
          </div>
          <ol className="space-y-4" aria-label="Service delivery process">
            {service.process.map((step) => {
              const StepIcon = getIcon(step.icon);
              return (
                <li key={step.number} className="flex items-start gap-4 p-5 rounded-[var(--radius-lg)] bg-[var(--color-bg-secondary)] border border-[var(--color-border)]">
                  <div className="h-10 w-10 rounded-full bg-[var(--color-brand-teal)] flex items-center justify-center shrink-0 text-white font-bold text-sm">
                    {step.number}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <StepIcon className="h-4 w-4 text-[var(--color-brand-teal)]" aria-hidden="true" />
                      <h3 className="font-bold text-[var(--color-text-primary)]">{step.title}</h3>
                    </div>
                    <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">{step.description}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Technologies */}
      {service.technologies.length > 0 && (
        <section aria-labelledby="tech-heading" className="section-padding bg-[var(--color-bg-secondary)]">
          <div className="container-base max-w-2xl text-center">
            <SectionLabel align="center" className="mb-4">Technologies</SectionLabel>
            <h2 id="tech-heading" className="text-2xl font-bold text-[var(--color-text-primary)] mb-6">
              What We Use for {service.name}
            </h2>
            <div className="flex flex-wrap justify-center gap-2.5">
              {service.technologies.map((tech) => (
                <span key={tech} className="px-3 py-1.5 rounded-full text-sm font-medium bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text-secondary)]">{tech}</span>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section aria-labelledby="related-products-heading" className="section-padding bg-[var(--color-bg)]">
          <div className="container-base">
            <div className="mb-8">
              <SectionLabel className="mb-3">Related Products</SectionLabel>
              <h2 id="related-products-heading" className="text-2xl font-bold text-[var(--color-text-primary)]">
                Products We&apos;ve Built Using {service.name}
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-2xl">
              {relatedProducts.map((product) => (
                <Link key={product.id} href={`/products/${product.id}`} className="group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-teal)] rounded-[var(--radius-lg)]">
                  <Card className="group-hover:border-[color:var(--color-brand-teal)]/40 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:shadow-[var(--shadow-lg)]">
                    <h3 className="font-bold text-[var(--color-text-primary)] mb-1">{product.name}</h3>
                    <p className="text-sm text-[var(--color-text-muted)] mb-3">{product.tagline}</p>
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-brand-teal)] group-hover:gap-2.5 transition-all">
                      View product <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      {service.faq.length > 0 && (
        <section aria-labelledby="faq-heading" className="section-padding bg-[var(--color-bg-secondary)]">
          <div className="container-base max-w-2xl">
            <div className="text-center mb-8">
              <SectionLabel align="center" className="mb-4">FAQ</SectionLabel>
              <h2 id="faq-heading" className="text-2xl font-bold text-[var(--color-text-primary)]">
                Frequently Asked Questions
              </h2>
            </div>
            <Accordion items={service.faq} />
          </div>
        </section>
      )}

      <CTABanner
        headline={`Ready to Start Your ${service.name} Project?`}
        subtext="Tell us what you're building. We'll get back to you within 24 hours."
        primaryLabel="Start a Project"
        primaryHref={`/contact?service=${service.id}`}
        secondaryLabel="See All Services"
        secondaryHref="/services"
      />
    </>
  );
}
