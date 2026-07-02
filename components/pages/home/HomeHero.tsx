"use client";

import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { m, LazyMotion, domAnimation, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { fadeUp, staggerContainer } from "@/lib/motion/variants";
import { transitions } from "@/lib/motion/config";

const techBadges = ["Next.js", "React 19", "TypeScript", "Supabase", "Vercel", "OpenAI"];

const stats = [
  { value: "6", label: "Products Built" },
  { value: "10+", label: "Technologies" },
  { value: "100%", label: "Code Ownership" },
  { value: "24h", label: "Response Time" },
];

export function HomeHero() {
  const prefersReduced = useReducedMotion();

  return (
    <LazyMotion features={domAnimation}>
      <section
        aria-labelledby="hero-heading"
        className="relative min-h-[100svh] flex flex-col items-center justify-center overflow-hidden pt-20 pb-12"
      >
        {/* Background grid */}
        <div className="absolute inset-0 bg-[var(--color-bg)]" aria-hidden="true">
          <div
            className="absolute inset-0 opacity-[0.03] dark:opacity-[0.06]"
            style={{
              backgroundImage: `linear-gradient(var(--color-brand-teal) 1px, transparent 1px), linear-gradient(90deg, var(--color-brand-teal) 1px, transparent 1px)`,
              backgroundSize: "48px 48px",
            }}
          />
          {/* Gradient orbs */}
          <div className="absolute top-1/4 -left-1/4 w-96 h-96 rounded-full bg-[var(--color-brand-teal)] opacity-5 blur-3xl" />
          <div className="absolute bottom-1/4 -right-1/4 w-96 h-96 rounded-full bg-[var(--color-brand-blue)] opacity-5 blur-3xl" />
        </div>

        <div className="relative container-base z-10">
          <m.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="max-w-4xl mx-auto text-center"
          >
            {/* Eyebrow */}
            <m.div
              variants={fadeUp}
              transition={transitions.ease}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--color-teal-tint)] border border-[color:var(--color-brand-teal)]/20 text-[var(--color-brand-teal)] text-xs font-semibold uppercase tracking-widest mb-6"
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              AI-Powered Software Company
            </m.div>

            {/* Headline */}
            <m.h1
              id="hero-heading"
              variants={fadeUp}
              transition={{ ...transitions.ease, delay: prefersReduced ? 0 : 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-[var(--color-text-primary)] leading-[1.08] tracking-tight mb-6"
            >
              We Build Software{" "}
              <span className="gradient-text">That Scales.</span>
            </m.h1>

            {/* Subheadline */}
            <m.p
              variants={fadeUp}
              transition={{ ...transitions.ease, delay: prefersReduced ? 0 : 0.2 }}
              className="text-lg sm:text-xl text-[var(--color-text-secondary)] max-w-2xl mx-auto leading-relaxed mb-8"
            >
              KaSar Tech builds AI applications, SaaS platforms, automation testing
              solutions, and enterprise software that transforms the way businesses operate.
            </m.p>

            {/* CTAs */}
            <m.div
              variants={fadeUp}
              transition={{ ...transitions.ease, delay: prefersReduced ? 0 : 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10"
            >
              <Button asChild size="lg" className="w-full sm:w-auto shadow-lg shadow-teal-500/20">
                <Link href="/contact">
                  Start a Project
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="secondary" className="w-full sm:w-auto">
                <Link href="/products">See Our Products</Link>
              </Button>
            </m.div>

            {/* Tech badges */}
            <m.div
              variants={fadeUp}
              transition={{ ...transitions.ease, delay: prefersReduced ? 0 : 0.4 }}
              className="flex flex-wrap items-center justify-center gap-2 mb-16"
            >
              <span className="text-xs text-[var(--color-text-muted)] mr-1">Built with</span>
              {techBadges.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-full text-xs font-medium bg-[var(--color-bg-secondary)] border border-[var(--color-border)] text-[var(--color-text-secondary)]"
                >
                  {tech}
                </span>
              ))}
            </m.div>

            {/* Stats */}
            <m.div
              variants={fadeUp}
              transition={{ ...transitions.ease, delay: prefersReduced ? 0 : 0.5 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-[var(--color-border)]"
            >
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-3xl sm:text-4xl font-bold gradient-text">{stat.value}</p>
                  <p className="text-sm text-[var(--color-text-muted)] mt-1">{stat.label}</p>
                </div>
              ))}
            </m.div>
          </m.div>
        </div>

        {/* Scroll indicator */}
        <m.div
          animate={prefersReduced ? {} : { y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          aria-hidden="true"
        >
          <div className="h-10 w-6 rounded-full border-2 border-[var(--color-border)] flex justify-center pt-2">
            <div className="h-1.5 w-1.5 rounded-full bg-[var(--color-brand-teal)]" />
          </div>
        </m.div>
      </section>
    </LazyMotion>
  );
}
