"use client";

import { m, LazyMotion, domAnimation } from "framer-motion";
import { pageEnter } from "@/lib/motion/variants";
import { transitions } from "@/lib/motion/config";

export function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation}>
      <m.div
        variants={pageEnter}
        initial="hidden"
        animate="visible"
        transition={transitions.ease}
      >
        {children}
      </m.div>
    </LazyMotion>
  );
}
