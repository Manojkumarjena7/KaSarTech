"use client";

import { useState } from "react";
import { AnimatePresence, m, LazyMotion, domAnimation } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { FAQItem } from "@/types";

interface AccordionItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
  index: number;
}

function AccordionItem({ question, answer, isOpen, onToggle, index }: AccordionItemProps) {
  const id = `accordion-${index}`;
  return (
    <div className="border-b border-[var(--color-border)] last:border-0">
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={`${id}-panel`}
        id={`${id}-trigger`}
        className="w-full flex items-center justify-between gap-4 py-4 text-left text-[var(--color-text-primary)] font-medium hover:text-[var(--color-brand-teal)] transition-colors focus-visible:outline-none focus-visible:text-[var(--color-brand-teal)]"
      >
        <span className="text-sm sm:text-base">{question}</span>
        <m.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="shrink-0 text-[var(--color-text-muted)]"
          aria-hidden="true"
        >
          <ChevronDown className="h-4 w-4" />
        </m.span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <m.div
            id={`${id}-panel`}
            role="region"
            aria-labelledby={`${id}-trigger`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-4 text-sm text-[var(--color-text-secondary)] leading-relaxed">
              {answer}
            </p>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}

interface AccordionProps {
  items: FAQItem[];
  allowMultiple?: boolean;
  className?: string;
}

export function Accordion({ items, allowMultiple = false, className }: AccordionProps) {
  const [openIndexes, setOpenIndexes] = useState<Set<number>>(new Set());

  const toggle = (index: number) => {
    setOpenIndexes((prev) => {
      const next = new Set(prev);
      if (next.has(index)) {
        next.delete(index);
      } else {
        if (!allowMultiple) next.clear();
        next.add(index);
      }
      return next;
    });
  };

  return (
    <LazyMotion features={domAnimation}>
      <div className={cn("divide-y divide-[var(--color-border)]", className)}>
        {items.map((item, i) => (
          <AccordionItem
            key={i}
            index={i}
            question={item.question}
            answer={item.answer}
            isOpen={openIndexes.has(i)}
            onToggle={() => toggle(i)}
          />
        ))}
      </div>
    </LazyMotion>
  );
}
