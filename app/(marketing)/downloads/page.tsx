import type { Metadata } from "next";
import { FileText, Download as DownloadIcon, Building2, BookOpen, Layers, TestTube2, Brain } from "lucide-react";
import { SectionLabel } from "@/components/sections/SectionLabel";
import { CTABanner } from "@/components/sections/CTABanner";
import { Card } from "@/components/ui/Card";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { downloads } from "@/lib/data/downloads";
import { SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Downloads",
  openGraph: { title: "Downloads | KaSar Tech", description: "Download the KaSar Tech company profile, service catalogue, portfolio, and product brochures." },
  description: "Download the KaSar Tech company profile, service catalogue, portfolio, and automation testing or AI solutions brochures.",
  alternates: { canonical: `${SITE_URL}/downloads` },
};

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Building2, BookOpen, Layers, TestTube2, Brain,
};

export default function DownloadsPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", url: "/" }, { name: "Downloads", url: "/downloads" }]} />

      {/* Hero */}
      <section className="pt-32 pb-16 bg-[var(--color-bg)]">
        <div className="container-base max-w-3xl">
          <SectionLabel className="mb-4">Download Center</SectionLabel>
          <h1 className="text-4xl sm:text-5xl font-bold text-[var(--color-text-primary)] mb-5 leading-tight">
            Resources to Share<br />
            <span className="gradient-text">Internally</span>
          </h1>
          <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed">
            Evaluating KaSar Tech with your team? Download our company profile, service catalogue, and portfolio to share with stakeholders.
          </p>
        </div>
      </section>

      {/* Downloads Grid */}
      <section aria-labelledby="downloads-heading" className="section-padding bg-[var(--color-bg-secondary)]">
        <div className="container-base">
          <h2 id="downloads-heading" className="sr-only">Available downloads</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-5" aria-label="Downloadable resources">
            {downloads.map((doc) => {
              const Icon = iconMap[doc.icon] ?? FileText;
              return (
                <li key={doc.id}>
                  <Card className="h-full flex flex-col">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="h-12 w-12 rounded-[var(--radius-lg)] bg-[var(--color-teal-tint)] flex items-center justify-center shrink-0">
                        <Icon className="h-6 w-6 text-[var(--color-brand-teal)]" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-bold text-[var(--color-text-primary)]">{doc.title}</h3>
                        <p className="text-xs text-[var(--color-text-muted)] mt-0.5">PDF · {doc.fileSize}</p>
                      </div>
                    </div>
                    <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed flex-1 mb-5">{doc.description}</p>
                    <a
                      href={doc.url}
                      download
                      className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-[var(--radius-md)] text-sm font-medium bg-[var(--color-brand-teal)] text-white hover:bg-[var(--color-brand-teal-light)] transition-colors w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-teal)] focus-visible:ring-offset-2"
                    >
                      <DownloadIcon className="h-4 w-4" aria-hidden="true" />
                      Download PDF
                    </a>
                  </Card>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <CTABanner
        headline="Have Questions After Reading?"
        subtext="We're happy to walk through any of these documents with you and your team."
        primaryLabel="Book a Call"
        primaryHref="/contact"
        secondaryLabel="See Our Products"
        secondaryHref="/products"
      />
    </>
  );
}
