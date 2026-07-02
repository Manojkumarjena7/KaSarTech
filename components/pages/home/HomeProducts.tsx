"use client";

import Link from "next/link";
import { m, LazyMotion, domAnimation } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { ProductStatusBadge } from "@/components/ui/Badge";
import { SectionLabel } from "@/components/sections/SectionLabel";
import { fadeUp, staggerContainer } from "@/lib/motion/variants";
import { transitions, VIEWPORT_CONFIG } from "@/lib/motion/config";
import type { Product } from "@/types";

interface HomeProductsProps {
  products: Pick<Product, "id" | "name" | "tagline" | "category" | "status">[];
}

const categoryColors: Record<string, string> = {
  fintech: "text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950",
  hospitality: "text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-950",
  digital: "text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-950",
  testing: "text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-950",
  ai: "text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950",
};

export function HomeProducts({ products }: HomeProductsProps) {
  return (
    <LazyMotion features={domAnimation}>
      <section aria-labelledby="products-heading" className="section-padding bg-[var(--color-bg)]">
        <div className="container-base">
          <m.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            transition={transitions.ease}
            className="text-center mb-12"
          >
            <SectionLabel align="center" className="mb-4">Our Products</SectionLabel>
            <h2 id="products-heading" className="text-3xl sm:text-4xl font-bold text-[var(--color-text-primary)] mb-4">
              Built Here. Used by Real Businesses.
            </h2>
            <p className="text-[var(--color-text-secondary)] max-w-xl mx-auto">
              Six products across fintech, hospitality, digital operations, and testing — all built and maintained by KaSar Tech.
            </p>
          </m.div>

          <m.ul
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
            aria-label="KaSar Tech products"
          >
            {products.map((product) => (
              <m.li key={product.id} variants={fadeUp} transition={transitions.spring}>
                <Link
                  href={`/products/${product.id}`}
                  className="group block h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-teal)] rounded-[var(--radius-lg)]"
                >
                  <Card className="h-full transition-all duration-200 group-hover:border-[color:var(--color-brand-teal)]/40 group-hover:shadow-[var(--shadow-lg)] group-hover:-translate-y-0.5">
                    <div className="flex items-start justify-between mb-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold capitalize ${categoryColors[product.category] ?? ""}`}>
                        {product.category}
                      </span>
                      <ProductStatusBadge status={product.status} />
                    </div>
                    <h3 className="font-bold text-[var(--color-text-primary)] text-lg mb-2">{product.name}</h3>
                    <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed mb-4">{product.tagline}</p>
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-brand-teal)] group-hover:gap-2.5 transition-all duration-150">
                      View product <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </Card>
                </Link>
              </m.li>
            ))}
          </m.ul>

          <m.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            transition={transitions.ease}
            className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-10"
          >
            <Link href="/products" className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-brand-teal)] hover:gap-3 transition-all">
              See all products <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <span className="hidden sm:block text-[var(--color-border)]">|</span>
            <Link href="/case-studies" className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-brand-teal)] transition-colors">
              Read case studies <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </m.div>
        </div>
      </section>
    </LazyMotion>
  );
}
