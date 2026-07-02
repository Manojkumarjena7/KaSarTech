"use client";

import { m, LazyMotion, domAnimation } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionLabel } from "@/components/sections/SectionLabel";
import { fadeUp } from "@/lib/motion/variants";
import { transitions, VIEWPORT_CONFIG } from "@/lib/motion/config";

const techItems = [
  "Next.js", "React 19", "TypeScript", "Tailwind CSS", "Framer Motion",
  "Python", "FastAPI", "Java", "Spring Boot", "Node.js",
  "Supabase", "PostgreSQL", "Redis", "AWS", "Vercel",
  "Docker", "Playwright", "Pytest", "OpenAI", "Claude",
];

export function HomeTechStack() {
  return (
    <LazyMotion features={domAnimation}>
      <section aria-labelledby="tech-heading" className="section-padding bg-[var(--color-bg-secondary)]">
        <div className="container-base">
          <m.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            transition={transitions.ease}
            className="text-center mb-10"
          >
            <SectionLabel align="center" className="mb-4">Powered By</SectionLabel>
            <h2 id="tech-heading" className="text-3xl sm:text-4xl font-bold text-[var(--color-text-primary)] mb-4">
              Tools We Trust in Production
            </h2>
            <p className="text-[var(--color-text-secondary)] max-w-md mx-auto text-sm">
              We choose for reliability and developer experience — not trends.
            </p>
          </m.div>

          <m.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            transition={transitions.ease}
            className="flex flex-wrap justify-center gap-2.5 mb-8"
          >
            {techItems.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 rounded-full text-sm font-medium bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:border-[color:var(--color-brand-teal)]/50 hover:text-[var(--color-brand-teal)] transition-all duration-150 cursor-default"
              >
                {tech}
              </span>
            ))}
          </m.div>

          <m.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            transition={transitions.ease}
            className="text-center"
          >
            <Link
              href="/technologies"
              className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-brand-teal)] hover:gap-3 transition-all"
            >
              See our full tech stack <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </m.div>
        </div>
      </section>
    </LazyMotion>
  );
}
