"use client";

import Link from "next/link";
import { m, LazyMotion, domAnimation } from "framer-motion";
import { Linkedin, ArrowRight, User } from "lucide-react";
import { SectionLabel } from "@/components/sections/SectionLabel";
import { Card } from "@/components/ui/Card";
import { fadeUp, staggerContainer } from "@/lib/motion/variants";
import { transitions, VIEWPORT_CONFIG } from "@/lib/motion/config";
import type { TeamMember } from "@/types";

interface HomeFoundersProps {
  founders: TeamMember[];
}

export function HomeFounders({ founders }: HomeFoundersProps) {
  return (
    <LazyMotion features={domAnimation}>
      <section aria-labelledby="founders-heading" className="section-padding bg-[var(--color-bg-secondary)]">
        <div className="container-base">
          <m.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            transition={transitions.ease}
            className="text-center mb-10"
          >
            <SectionLabel align="center" className="mb-4">The Founders</SectionLabel>
            <h2 id="founders-heading" className="text-3xl sm:text-4xl font-bold text-[var(--color-text-primary)] mb-4">
              People Behind the Products
            </h2>
          </m.div>

          <m.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto"
          >
            {founders.map((founder) => (
              <m.div key={founder.id} variants={fadeUp} transition={transitions.spring}>
                <Card className="text-center p-8">
                  <div className="h-20 w-20 rounded-full bg-gradient-to-br from-teal-400 to-blue-500 flex items-center justify-center mx-auto mb-4">
                    <User className="h-10 w-10 text-white" aria-hidden="true" />
                  </div>
                  <h3 className="font-bold text-lg text-[var(--color-text-primary)]">{founder.name}</h3>
                  <p className="text-sm text-[var(--color-brand-teal)] font-medium mt-1 mb-3">{founder.role}</p>
                  <div className="flex flex-wrap justify-center gap-1.5 mb-4">
                    {founder.areas.slice(0, 3).map((area) => (
                      <span key={area} className="px-2 py-0.5 text-xs rounded-full bg-[var(--color-bg-tertiary)] text-[var(--color-text-muted)]">{area}</span>
                    ))}
                  </div>
                  <a
                    href={founder.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${founder.name} on LinkedIn`}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--color-text-muted)] hover:text-[var(--color-brand-teal)] transition-colors"
                  >
                    <Linkedin className="h-3.5 w-3.5" aria-hidden="true" /> LinkedIn
                  </a>
                </Card>
              </m.div>
            ))}
          </m.div>

          <m.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            transition={transitions.ease}
            className="text-center mt-8"
          >
            <Link href="/about" className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-brand-teal)] hover:gap-3 transition-all">
              Our full story <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </m.div>
        </div>
      </section>
    </LazyMotion>
  );
}
