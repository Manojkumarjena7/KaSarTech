"use client";

import Link from "next/link";
import { m, LazyMotion, domAnimation } from "framer-motion";
import { ArrowRight, Monitor, Brain, TestTube2, Cloud, Building, Plug, Smartphone, Palette, Lightbulb, ServerCog } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { SectionLabel } from "@/components/sections/SectionLabel";
import { fadeUp, staggerContainer } from "@/lib/motion/variants";
import { transitions, VIEWPORT_CONFIG } from "@/lib/motion/config";
import type { Service } from "@/types";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Monitor, Brain, TestTube2, Cloud, Building, Plug, Smartphone, Palette, Lightbulb, ServerCog,
};

interface HomeServicesProps {
  services: Pick<Service, "id" | "name" | "tagline" | "icon">[];
}

export function HomeServices({ services }: HomeServicesProps) {
  return (
    <LazyMotion features={domAnimation}>
      <section aria-labelledby="services-heading" className="section-padding bg-[var(--color-bg-secondary)]">
        <div className="container-base">
          <m.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            transition={transitions.ease}
            className="text-center mb-12"
          >
            <SectionLabel align="center" className="mb-4">What We Build</SectionLabel>
            <h2 id="services-heading" className="text-3xl sm:text-4xl font-bold text-[var(--color-text-primary)] mb-4">
              Software Engineered for Scale
            </h2>
            <p className="text-[var(--color-text-secondary)] max-w-xl mx-auto">
              From AI applications to enterprise platforms — we build software that grows with your business.
            </p>
          </m.div>

          <m.ul
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
            aria-label="Our services"
          >
            {services.map((service) => {
              const Icon = iconMap[service.icon] ?? Monitor;
              return (
                <m.li key={service.id} variants={fadeUp} transition={transitions.spring}>
                  <Link href={`/services/${service.id}`} className="group block h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-teal)] rounded-[var(--radius-lg)]">
                    <Card className="h-full transition-all duration-200 group-hover:border-[color:var(--color-brand-teal)]/40 group-hover:shadow-[var(--shadow-lg)] group-hover:-translate-y-0.5">
                      <div className="h-10 w-10 rounded-[var(--radius-md)] bg-[var(--color-teal-tint)] flex items-center justify-center mb-4 group-hover:bg-[var(--color-brand-teal)] transition-colors duration-200">
                        <Icon className="h-5 w-5 text-[var(--color-brand-teal)] group-hover:text-white transition-colors duration-200" aria-hidden="true" />
                      </div>
                      <h3 className="font-semibold text-[var(--color-text-primary)] mb-1.5 text-sm">{service.name}</h3>
                      <p className="text-xs text-[var(--color-text-muted)] leading-relaxed mb-3">{service.tagline}</p>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--color-brand-teal)] group-hover:gap-2 transition-all duration-150">
                        Learn more <ArrowRight className="h-3 w-3" aria-hidden="true" />
                      </span>
                    </Card>
                  </Link>
                </m.li>
              );
            })}
          </m.ul>

          <m.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            transition={transitions.ease}
            className="text-center mt-10"
          >
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-brand-teal)] hover:gap-3 transition-all duration-150"
            >
              Explore all services <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </m.div>
        </div>
      </section>
    </LazyMotion>
  );
}
