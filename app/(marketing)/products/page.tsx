import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionLabel } from "@/components/sections/SectionLabel";
import { CTABanner } from "@/components/sections/CTABanner";
import { Card } from "@/components/ui/Card";
import { ProductStatusBadge } from "@/components/ui/Badge";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { products } from "@/lib/data/products";
import { SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Products",
  openGraph: { title: "Products | KaSar Tech", description: "Six software products built by KaSar Tech: Credit Intelligence, Sivam Loan, Cafe QR, DigiHub, AI Testing Platform, and Automation Framework." },
  description: "Six software products built by KaSar Tech: Credit Intelligence, Sivam Loan, Cafe QR, DigiHub, AI Testing Platform, and Automation Framework.",
  alternates: { canonical: `${SITE_URL}/products` },
};

const categoryColors: Record<string, string> = {
  fintech:     "text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800",
  hospitality: "text-orange-700 dark:text-orange-400 bg-orange-50 dark:bg-orange-950 border-orange-200 dark:border-orange-800",
  digital:     "text-purple-700 dark:text-purple-400 bg-purple-50 dark:bg-purple-950 border-purple-200 dark:border-purple-800",
  testing:     "text-green-700 dark:text-green-400 bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800",
  ai:          "text-indigo-700 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950 border-indigo-200 dark:border-indigo-800",
};

export default function ProductsPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", url: "/" }, { name: "Products", url: "/products" }]} />

      {/* Hero */}
      <section className="pt-32 pb-16 bg-[var(--color-bg)]">
        <div className="container-base max-w-3xl">
          <SectionLabel className="mb-4">Our Products</SectionLabel>
          <h1 className="text-4xl sm:text-5xl font-bold text-[var(--color-text-primary)] mb-5 leading-tight">
            Real Software.<br />
            <span className="gradient-text">Used by Real Businesses.</span>
          </h1>
          <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed">
            Six products across fintech, hospitality, digital operations, and automated testing — all designed, built, and maintained by KaSar Tech.
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section aria-labelledby="products-heading" className="section-padding bg-[var(--color-bg-secondary)]">
        <div className="container-base">
          <h2 id="products-heading" className="sr-only">All Products</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5" aria-label="KaSar Tech products">
            {products.map((product) => (
              <li key={product.id}>
                <Link
                  href={`/products/${product.id}`}
                  className="group block h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-teal)] rounded-[var(--radius-lg)]"
                >
                  <Card className="h-full flex flex-col transition-all duration-200 group-hover:border-[color:var(--color-brand-teal)]/40 group-hover:shadow-[var(--shadow-lg)] group-hover:-translate-y-0.5">
                    <div className="flex items-start justify-between mb-4">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border capitalize ${categoryColors[product.category] ?? ""}`}>
                        {product.category}
                      </span>
                      <ProductStatusBadge status={product.status} />
                    </div>
                    <h2 className="font-bold text-xl text-[var(--color-text-primary)] mb-2">{product.name}</h2>
                    <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed flex-1 mb-5">{product.tagline}</p>
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {product.techStack[0]?.technologies.slice(0, 3).map((tech) => (
                        <span key={tech} className="px-2 py-0.5 text-xs rounded-full bg-[var(--color-bg-tertiary)] text-[var(--color-text-muted)] border border-[var(--color-border)]">{tech}</span>
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-brand-teal)] group-hover:gap-2.5 transition-all duration-150">
                      View product <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </Card>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTABanner
        headline="Need a Custom Solution?"
        subtext="Our products can be extended or we can build something tailored to your exact needs."
        primaryLabel="Talk to Us"
        primaryHref="/contact"
        secondaryLabel="Read Case Studies"
        secondaryHref="/case-studies"
      />
    </>
  );
}
