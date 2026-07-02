"use client";

import { m, LazyMotion, domAnimation } from "framer-motion";
import { Search, Pen, Code2, TestTube2, Rocket, Wrench } from "lucide-react";
import { SectionLabel } from "@/components/sections/SectionLabel";
import { fadeUp, staggerContainer } from "@/lib/motion/variants";
import { transitions, VIEWPORT_CONFIG } from "@/lib/motion/config";

const steps = [
  { number: "01", icon: Search, title: "Discovery", description: "Understanding your goals, users, and technical requirements through structured workshops." },
  { number: "02", icon: Pen, title: "Design", description: "Wireframes, design system, and responsive UI design — all reviewed before engineering starts." },
  { number: "03", icon: Code2, title: "Build", description: "Engineering in sprints with weekly demos, pull requests, and feedback loops." },
  { number: "04", icon: TestTube2, title: "Test", description: "Automated testing, cross-browser checks, and accessibility audits before every release." },
  { number: "05", icon: Rocket, title: "Launch", description: "Deployment, SEO setup, monitoring, and a full technical handover with documentation." },
  { number: "06", icon: Wrench, title: "Maintain", description: "Ongoing support, dependency updates, and iterative improvements after launch." },
];

export function HomeProcess() {
  return (
    <LazyMotion features={domAnimation}>
      <section aria-labelledby="process-heading" className="section-padding bg-[var(--color-bg)]">
        <div className="container-base">
          <m.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            transition={transitions.ease}
            className="text-center mb-12"
          >
            <SectionLabel align="center" className="mb-4">How We Work</SectionLabel>
            <h2 id="process-heading" className="text-3xl sm:text-4xl font-bold text-[var(--color-text-primary)] mb-4">
              A Process Built for Quality
            </h2>
            <p className="text-[var(--color-text-secondary)] max-w-xl mx-auto">
              Every project follows the same disciplined process — so you always know what to expect.
            </p>
          </m.div>

          <m.ol
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            aria-label="Our development process"
          >
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <m.li key={step.number} variants={fadeUp} transition={transitions.spring}>
                  <div className="flex gap-4 p-5 rounded-[var(--radius-lg)] bg-[var(--color-bg-secondary)] border border-[var(--color-border)] h-full">
                    <div className="shrink-0">
                      <div className="h-10 w-10 rounded-[var(--radius-md)] bg-[var(--color-brand-teal)] flex items-center justify-center">
                        <Icon className="h-5 w-5 text-white" aria-hidden="true" />
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="text-xs font-bold text-[var(--color-brand-teal)] tabular-nums">{step.number}</span>
                        <h3 className="font-semibold text-[var(--color-text-primary)]">{step.title}</h3>
                      </div>
                      <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                </m.li>
              );
            })}
          </m.ol>
        </div>
      </section>
    </LazyMotion>
  );
}
