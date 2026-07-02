"use client";

import { m, LazyMotion, domAnimation } from "framer-motion";
import { Cpu, ShieldCheck, Handshake } from "lucide-react";
import { SectionLabel } from "@/components/sections/SectionLabel";
import { fadeUp, staggerContainer } from "@/lib/motion/variants";
import { transitions, VIEWPORT_CONFIG } from "@/lib/motion/config";

const pillars = [
  {
    icon: Cpu,
    title: "AI-First Engineering",
    description: "We integrate AI into every product by default — not as an afterthought. From credit intelligence to automated testing, our products are powered by modern AI models.",
    color: "from-teal-500 to-blue-500",
  },
  {
    icon: ShieldCheck,
    title: "Production-Grade Quality",
    description: "Every project ships with 90+ Lighthouse scores, WCAG accessibility, full test coverage, and security headers. Quality is a requirement, not a feature.",
    color: "from-blue-500 to-indigo-500",
  },
  {
    icon: Handshake,
    title: "Long-Term Partnership",
    description: "We don't disappear after launch. We maintain, iterate, and grow alongside your product — because we measure success by your success, not by deliverable checkboxes.",
    color: "from-indigo-500 to-purple-500",
  },
];

export function HomeWhyUs() {
  return (
    <LazyMotion features={domAnimation}>
      <section aria-labelledby="why-heading" className="section-padding bg-[var(--color-bg)]">
        <div className="container-base">
          <m.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            transition={transitions.ease}
            className="text-center mb-12"
          >
            <SectionLabel align="center" className="mb-4">Why KaSar Tech</SectionLabel>
            <h2 id="why-heading" className="text-3xl sm:text-4xl font-bold text-[var(--color-text-primary)] mb-4">
              Built Different. Delivered Different.
            </h2>
            <p className="text-[var(--color-text-secondary)] max-w-xl mx-auto">
              Not a template agency. Not a one-and-done freelancer. A software product company with the discipline to build things that last.
            </p>
          </m.div>

          <m.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <m.div
                  key={pillar.title}
                  variants={fadeUp}
                  transition={transitions.spring}
                  className="relative p-6 rounded-[var(--radius-xl)] bg-[var(--color-bg-secondary)] border border-[var(--color-border)] overflow-hidden group"
                >
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r opacity-80 rounded-t-[var(--radius-xl)]" style={{ backgroundImage: `linear-gradient(to right, ${pillar.color.replace("from-", "").replace("to-", ", ")})` }} aria-hidden="true" />
                  <div className={`h-12 w-12 rounded-[var(--radius-lg)] bg-gradient-to-br ${pillar.color} flex items-center justify-center mb-4`}>
                    <Icon className="h-6 w-6 text-white" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold text-[var(--color-text-primary)] mb-3">{pillar.title}</h3>
                  <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">{pillar.description}</p>
                </m.div>
              );
            })}
          </m.div>
        </div>
      </section>
    </LazyMotion>
  );
}
