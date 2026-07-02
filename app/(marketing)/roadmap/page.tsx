import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { SectionLabel } from "@/components/sections/SectionLabel";
import { CTABanner } from "@/components/sections/CTABanner";
import { RoadmapBoard } from "@/components/pages/roadmap/RoadmapBoard";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { roadmapItems } from "@/lib/data/roadmap";
import { SITE_URL } from "@/lib/constants";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Roadmap",
  openGraph: { title: "Roadmap | KaSar Tech", description: "See what KaSar Tech is building next — planned, in progress, and recently released features across all products." },
  description: "See what KaSar Tech is building next across all our products — Credit Intelligence, Sivam Loan, Cafe QR, DigiHub, AI Testing Platform, and Automation Framework.",
  alternates: { canonical: `${SITE_URL}/roadmap` },
};

export default function RoadmapPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", url: "/" }, { name: "Roadmap", url: "/roadmap" }]} />

      {/* Hero */}
      <section className="pt-32 pb-16 bg-[var(--color-bg)]">
        <div className="container-base max-w-3xl">
          <SectionLabel className="mb-4">Public Roadmap</SectionLabel>
          <h1 className="text-4xl sm:text-5xl font-bold text-[var(--color-text-primary)] mb-5 leading-tight">
            What We&apos;re<br />
            <span className="gradient-text">Building Next</span>
          </h1>
          <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed">
            We build in public. See exactly what&apos;s planned, in progress, and recently shipped across every KaSar Tech product.
          </p>
        </div>
      </section>

      {/* Roadmap Board */}
      <section aria-labelledby="roadmap-board-heading" className="section-padding bg-[var(--color-bg-secondary)]">
        <div className="container-base">
          <h2 id="roadmap-board-heading" className="sr-only">Product roadmap board</h2>
          <RoadmapBoard items={roadmapItems} />
        </div>
      </section>

      {/* Feature Request CTA */}
      <section aria-labelledby="request-heading" className="section-padding bg-[var(--color-bg)]">
        <div className="container-base max-w-2xl text-center">
          <div className="h-14 w-14 rounded-full bg-[var(--color-teal-tint)] flex items-center justify-center mx-auto mb-5">
            <MapPin className="h-7 w-7 text-[var(--color-brand-teal)]" aria-hidden="true" />
          </div>
          <h2 id="request-heading" className="text-2xl sm:text-3xl font-bold text-[var(--color-text-primary)] mb-4">
            Don&apos;t See What You Need?
          </h2>
          <p className="text-[var(--color-text-secondary)] mb-6">
            Our feature request portal is coming soon. For now, reach out directly and tell us what you&apos;d like to see.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-brand-teal)] hover:gap-3 transition-all"
          >
            Submit a Feature Request <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <CTABanner
        headline="Want Early Access to New Features?"
        subtext="Subscribe to our newsletter and be the first to know when new features ship."
        primaryLabel="Subscribe to Updates"
        primaryHref="/newsletter"
        secondaryLabel="See Our Products"
        secondaryHref="/products"
      />
    </>
  );
}
