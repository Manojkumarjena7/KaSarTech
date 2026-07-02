import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, CheckCircle } from "lucide-react";
import { SectionLabel } from "@/components/sections/SectionLabel";
import { CTABanner } from "@/components/sections/CTABanner";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { ProductStatusBadge } from "@/components/ui/Badge";
import { Accordion } from "@/components/ui/Accordion";
import { SoftwareApplicationJsonLd, BreadcrumbJsonLd, FAQJsonLd } from "@/components/seo/JsonLd";
import { products } from "@/lib/data/products";
import { PRODUCT_SLUGS, SITE_URL } from "@/lib/constants";

export async function generateStaticParams() {
  return PRODUCT_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((p) => p.id === slug);
  if (!product) return { title: "Product Not Found" };
  const desc = `${product.tagline} — A KaSar Tech product.`;
  return {
    title: product.name,
    description: desc,
    alternates: { canonical: `${SITE_URL}/products/${slug}` },
    openGraph: { title: `${product.name} | KaSar Tech`, description: desc },
  };
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((p) => p.id === slug);
  if (!product) notFound();

  const relatedProducts = products.filter((p) => product.relatedProductIds.includes(p.id));

  return (
    <>
      <SoftwareApplicationJsonLd
        name={product.name}
        description={product.tagline}
        url={`${SITE_URL}/products/${slug}`}
      />
      <FAQJsonLd items={product.faq} />
      <BreadcrumbJsonLd items={[
        { name: "Home", url: "/" },
        { name: "Products", url: "/products" },
        { name: product.name, url: `/products/${slug}` },
      ]} />

      {/* Hero */}
      <section className="pt-32 pb-16 bg-[var(--color-bg)]">
        <div className="container-base max-w-4xl">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-2 text-sm text-[var(--color-text-muted)]">
              <li><Link href="/" className="hover:text-[var(--color-brand-teal)] transition-colors">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/products" className="hover:text-[var(--color-brand-teal)] transition-colors">Products</Link></li>
              <li aria-hidden="true">/</li>
              <li className="text-[var(--color-text-primary)]" aria-current="page">{product.name}</li>
            </ol>
          </nav>

          <div className="flex flex-col sm:flex-row sm:items-start gap-5 mb-6">
            <div className="h-16 w-16 rounded-[var(--radius-xl)] bg-gradient-to-br from-teal-400 to-blue-500 flex items-center justify-center shrink-0">
              <span className="text-white font-black text-xl">{product.name.slice(0, 2).toUpperCase()}</span>
            </div>
            <div>
              <div className="flex items-center gap-3 mb-2">
                <ProductStatusBadge status={product.status} />
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)] border border-[var(--color-border)]">{product.category}</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--color-text-primary)] leading-tight">{product.name}</h1>
              <p className="text-lg text-[var(--color-text-secondary)] mt-3 max-w-2xl leading-relaxed">{product.tagline}</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            {product.status !== "upcoming" && product.status !== "in-development" ? (
              <Button asChild size="lg">
                <Link href="/contact">Request a Demo</Link>
              </Button>
            ) : (
              <Button asChild size="lg">
                <Link href="/newsletter">Join the Waitlist</Link>
              </Button>
            )}
            {product.caseStudySlug && (
              <Button asChild size="lg" variant="secondary">
                <Link href={`/case-studies/${product.caseStudySlug}`}>
                  Read the Case Study <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            )}
          </div>
        </div>
      </section>

      {/* About */}
      <section aria-labelledby="about-heading" className="section-padding bg-[var(--color-bg-secondary)]">
        <div className="container-base max-w-3xl">
          <SectionLabel className="mb-4">About This Product</SectionLabel>
          <h2 id="about-heading" className="text-2xl sm:text-3xl font-bold text-[var(--color-text-primary)] mb-5">{product.name}</h2>
          <p className="text-[var(--color-text-secondary)] leading-relaxed text-lg">{product.description}</p>
        </div>
      </section>

      {/* Features */}
      <section aria-labelledby="features-heading" className="section-padding bg-[var(--color-bg)]">
        <div className="container-base">
          <div className="text-center mb-10">
            <SectionLabel align="center" className="mb-4">Features</SectionLabel>
            <h2 id="features-heading" className="text-2xl sm:text-3xl font-bold text-[var(--color-text-primary)]">
              What {product.name} Does
            </h2>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5" aria-label="Product features">
            {product.features.map((feature) => (
              <li key={feature.title}>
                <Card className="h-full">
                  <div className="h-10 w-10 rounded-[var(--radius-md)] bg-[var(--color-teal-tint)] flex items-center justify-center mb-4">
                    <CheckCircle className="h-5 w-5 text-[var(--color-brand-teal)]" aria-hidden="true" />
                  </div>
                  <h3 className="font-bold text-[var(--color-text-primary)] mb-2">{feature.title}</h3>
                  <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">{feature.description}</p>
                </Card>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Benefits */}
      <section aria-labelledby="benefits-heading" className="section-padding bg-[var(--color-bg-secondary)]">
        <div className="container-base max-w-4xl">
          <div className="text-center mb-10">
            <SectionLabel align="center" className="mb-4">Benefits</SectionLabel>
            <h2 id="benefits-heading" className="text-2xl sm:text-3xl font-bold text-[var(--color-text-primary)]">
              Business Impact
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {product.benefits.map((benefit) => (
              <Card key={benefit.title} className="text-center p-8">
                <p className="text-4xl font-black gradient-text mb-2">{benefit.metric}</p>
                <p className="font-bold text-[var(--color-text-primary)] mb-2">{benefit.title}</p>
                <p className="text-sm text-[var(--color-text-secondary)]">{benefit.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section aria-labelledby="stack-heading" className="section-padding bg-[var(--color-bg)]">
        <div className="container-base max-w-3xl">
          <div className="mb-8">
            <SectionLabel className="mb-4">Technology Stack</SectionLabel>
            <h2 id="stack-heading" className="text-2xl font-bold text-[var(--color-text-primary)]">
              Built With
            </h2>
          </div>
          <div className="space-y-4">
            {product.techStack.map((layer) => (
              <div key={layer.layer} className="flex items-start gap-4 p-4 rounded-[var(--radius-lg)] bg-[var(--color-bg-secondary)] border border-[var(--color-border)]">
                <span className="text-xs font-bold text-[var(--color-brand-teal)] w-20 shrink-0 pt-0.5 uppercase tracking-wide">{layer.layer}</span>
                <div className="flex flex-wrap gap-2">
                  {layer.technologies.map((tech) => (
                    <span key={tech} className="px-2.5 py-1 text-xs font-medium rounded-full bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text-primary)]">{tech}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Roadmap */}
      {product.roadmap.length > 0 && (
        <section aria-labelledby="roadmap-heading" className="section-padding bg-[var(--color-bg-secondary)]">
          <div className="container-base max-w-2xl">
            <div className="mb-8">
              <SectionLabel className="mb-4">Product Roadmap</SectionLabel>
              <h2 id="roadmap-heading" className="text-2xl font-bold text-[var(--color-text-primary)]">What&apos;s Coming Next</h2>
            </div>
            <ul className="space-y-3" aria-label="Product roadmap items">
              {product.roadmap.map((item) => (
                <li key={item.id} className="flex items-start gap-3 p-4 rounded-[var(--radius-lg)] bg-[var(--color-surface)] border border-[var(--color-border)]">
                  <span className={`mt-0.5 h-2.5 w-2.5 rounded-full shrink-0 ${item.status === "in_progress" ? "bg-[var(--color-brand-teal)]" : "bg-[var(--color-border-strong)]"}`} aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-sm text-[var(--color-text-primary)]">{item.title}</p>
                    <p className="text-xs text-[var(--color-text-muted)] mt-0.5">{item.description}</p>
                  </div>
                  <span className="ml-auto text-xs font-medium text-[var(--color-text-muted)] capitalize shrink-0">{item.status.replace("_", " ")}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Changelog */}
      {product.changelog.length > 0 && (
        <section aria-labelledby="changelog-heading" className="section-padding bg-[var(--color-bg)]">
          <div className="container-base max-w-2xl">
            <div className="mb-8">
              <SectionLabel className="mb-4">Version History</SectionLabel>
              <h2 id="changelog-heading" className="text-2xl font-bold text-[var(--color-text-primary)]">Changelog</h2>
            </div>
            <div className="space-y-6">
              {product.changelog.map((entry) => (
                <div key={entry.version} className="border-l-2 border-[var(--color-brand-teal)] pl-5">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="font-bold text-[var(--color-text-primary)]">v{entry.version}</span>
                    <time className="text-xs text-[var(--color-text-muted)]">{entry.date}</time>
                  </div>
                  <ul className="space-y-1">
                    {entry.changes.map((change, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-[var(--color-text-secondary)]">
                        <span className="text-[var(--color-brand-teal)] mt-1 shrink-0" aria-hidden="true">—</span>
                        {change}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      {product.faq.length > 0 && (
        <section aria-labelledby="faq-heading" className="section-padding bg-[var(--color-bg-secondary)]">
          <div className="container-base max-w-2xl">
            <div className="text-center mb-8">
              <SectionLabel align="center" className="mb-4">FAQ</SectionLabel>
              <h2 id="faq-heading" className="text-2xl font-bold text-[var(--color-text-primary)]">Frequently Asked Questions</h2>
            </div>
            <Accordion items={product.faq} />
          </div>
        </section>
      )}

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section aria-labelledby="related-heading" className="section-padding bg-[var(--color-bg)]">
          <div className="container-base">
            <div className="mb-8">
              <SectionLabel className="mb-4">Related</SectionLabel>
              <h2 id="related-heading" className="text-2xl font-bold text-[var(--color-text-primary)]">Other Products You Might Like</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-2xl">
              {relatedProducts.map((rp) => (
                <Link key={rp.id} href={`/products/${rp.id}`} className="group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-teal)] rounded-[var(--radius-lg)]">
                  <Card className="group-hover:border-[color:var(--color-brand-teal)]/40 transition-all duration-200 group-hover:-translate-y-0.5">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-bold text-[var(--color-text-primary)]">{rp.name}</h3>
                      <ProductStatusBadge status={rp.status} />
                    </div>
                    <p className="text-sm text-[var(--color-text-muted)] mb-3">{rp.tagline}</p>
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-brand-teal)] group-hover:gap-2.5 transition-all">
                      View <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTABanner
        headline={`Interested in ${product.name}?`}
        subtext="Get in touch and we'll tell you exactly how it can work for your organisation."
        primaryLabel="Contact Us"
        primaryHref="/contact"
        secondaryLabel="All Products"
        secondaryHref="/products"
      />
    </>
  );
}
