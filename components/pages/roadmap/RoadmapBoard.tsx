"use client";

import { useState, useMemo } from "react";
import { m, LazyMotion, domAnimation } from "framer-motion";
import { RoadmapStatusBadge } from "@/components/ui/Badge";
import { fadeUp, staggerContainer } from "@/lib/motion/variants";
import { transitions } from "@/lib/motion/config";
import type { RoadmapItem, RoadmapStatus } from "@/types";

interface RoadmapBoardProps {
  items: RoadmapItem[];
}

const statusColumns: { status: RoadmapStatus; label: string }[] = [
  { status: "planned", label: "Planned" },
  { status: "research", label: "Research" },
  { status: "in_progress", label: "In Progress" },
  { status: "testing", label: "Testing" },
  { status: "released", label: "Released" },
  { status: "completed", label: "Completed" },
];

const productFilters = [
  { value: "all", label: "All Products" },
  { value: "credit-intelligence", label: "Credit Intelligence" },
  { value: "sivam-loan", label: "Sivam Loan" },
  { value: "cafe-qr", label: "Cafe QR" },
  { value: "digihub", label: "DigiHub" },
  { value: "ai-testing-platform", label: "AI Testing Platform" },
  { value: "automation-framework", label: "Automation Framework" },
  { value: "website", label: "KaSar Tech Website" },
];

export function RoadmapBoard({ items }: RoadmapBoardProps) {
  const [activeProduct, setActiveProduct] = useState("all");

  const filteredItems = useMemo(() => {
    if (activeProduct === "all") return items;
    return items.filter((item) => item.product === activeProduct);
  }, [items, activeProduct]);

  const itemsByStatus = useMemo(() => {
    const map: Record<RoadmapStatus, RoadmapItem[]> = {
      planned: [], research: [], in_progress: [], testing: [], released: [], completed: [],
    };
    filteredItems.forEach((item) => map[item.status].push(item));
    return map;
  }, [filteredItems]);

  return (
    <LazyMotion features={domAnimation}>
      <div>
        {/* Product Filter */}
        <div className="flex flex-wrap gap-2 mb-8" role="tablist" aria-label="Filter roadmap by product">
          {productFilters.map((filter) => (
            <button
              key={filter.value}
              role="tab"
              aria-selected={activeProduct === filter.value}
              onClick={() => setActiveProduct(filter.value)}
              className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-teal)] ${
                activeProduct === filter.value
                  ? "bg-[var(--color-brand-teal)] text-white"
                  : "bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)] border border-[var(--color-border)] hover:border-[color:var(--color-brand-teal)]/50"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Kanban Columns */}
        <m.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4"
        >
          {statusColumns.map((col) => (
            <m.div key={col.status} variants={fadeUp} transition={transitions.ease}>
              <div className="mb-3 flex items-center justify-between">
                <RoadmapStatusBadge status={col.status} />
                <span className="text-xs text-[var(--color-text-muted)] font-medium">{itemsByStatus[col.status].length}</span>
              </div>
              <div className="space-y-3 min-h-[100px]">
                {itemsByStatus[col.status].length === 0 ? (
                  <div className="p-4 rounded-[var(--radius-lg)] border border-dashed border-[var(--color-border)] text-center">
                    <p className="text-xs text-[var(--color-text-muted)]">No items</p>
                  </div>
                ) : (
                  itemsByStatus[col.status].map((item) => (
                    <div key={item.id} className="p-4 rounded-[var(--radius-lg)] bg-[var(--color-surface)] border border-[var(--color-border)]">
                      <p className="font-semibold text-sm text-[var(--color-text-primary)] mb-1">{item.title}</p>
                      <p className="text-xs text-[var(--color-text-secondary)] leading-relaxed mb-2">{item.description}</p>
                      <span className="text-xs text-[var(--color-text-muted)] capitalize">{item.product.replace(/-/g, " ")}</span>
                    </div>
                  ))
                )}
              </div>
            </m.div>
          ))}
        </m.div>
      </div>
    </LazyMotion>
  );
}
