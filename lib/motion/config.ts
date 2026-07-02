import type { Transition } from "framer-motion";

export const transitions = {
  spring: { type: "spring", stiffness: 100, damping: 15, mass: 1 } satisfies Transition,
  springFast: { type: "spring", stiffness: 200, damping: 20 } satisfies Transition,
  ease: { type: "tween", duration: 0.3, ease: [0.4, 0, 0.2, 1] } satisfies Transition,
  easeFast: { type: "tween", duration: 0.15, ease: [0.4, 0, 0.2, 1] } satisfies Transition,
  easeOut: { type: "tween", duration: 0.4, ease: [0, 0, 0.2, 1] } satisfies Transition,
  slow: { type: "tween", duration: 0.6, ease: [0.4, 0, 0.2, 1] } satisfies Transition,
};

export const VIEWPORT_CONFIG = {
  once: true,
  amount: 0.15,
} as const;
