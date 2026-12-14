"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  Code2,
  Database,
  Sparkles,
  ClipboardList,
  PanelsTopLeft,
  ArrowUpRight,
  Check,
} from "lucide-react";
import { Container } from "@/components/common/container";
import { CapabilitiesHeader } from "./capabilities-header";
import { categories } from "./capabilities.data";

const icons = {
  code: Code2,
  database: Database,
  sparkles: Sparkles,
  form: ClipboardList,
  layout: PanelsTopLeft,
};

export function CapabilitiesSection() {
  const prefersReduced = useReducedMotion();
  const [activeId, setActiveId] = useState(categories[0].id);
  const activeCategory = categories.find((category) => category.id === activeId) || categories[0];
  const ActiveIcon = icons[activeCategory.icon];

  return (
    <section
      aria-labelledby="capabilities-heading"
      className="relative overflow-hidden bg-surface py-14 sm:py-16 lg:py-20"
    >
      <Container>
        <CapabilitiesHeader prefersReduced={prefersReduced} />

        <div className="grid gap-5 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-8">
          <nav aria-label="Capability categories" className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-2 lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0 lg:pb-0">
            {categories.map((category, index) => {
              const Icon = icons[category.icon];
              const active = category.id === activeId;

              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveId(category.id)}
                  aria-pressed={active}
                  className={
                    "inline-flex min-h-10 shrink-0 items-center gap-2.5 rounded-[4px] border px-3 py-2.5 text-left text-[12px] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary lg:w-full " +
                    (active
                      ? "border-brand-primary/35 bg-background text-foreground"
                      : "border-transparent text-muted hover:border-border hover:bg-background/70 hover:text-foreground")
                  }
                >
                  <Icon size={15} className={active ? "text-brand-primary" : "text-muted"} aria-hidden="true" />
                  <span className="whitespace-nowrap font-medium">{category.label}</span>
                  <span className="ml-auto hidden font-mono text-[9px] text-muted lg:inline">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </button>
              );
            })}
          </nav>

          <div className="min-w-0 overflow-hidden rounded-[6px] border border-border bg-surface-raised">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeCategory.id}
                initial={prefersReduced ? false : { opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="border-b border-border px-4 py-4 sm:px-6 sm:py-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex size-8 items-center justify-center rounded-[4px] bg-brand-primary/10 text-brand-primary">
                      <ActiveIcon size={16} aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-brand-primary">
                      {activeCategory.shortLabel} / optional configuration
                    </span>
                  </div>
                  <p className="mt-3 max-w-[620px] text-[13px] leading-relaxed text-muted">
                    {activeCategory.summary}
                  </p>
                </div>

                <div className="divide-y divide-border/80">
                  {activeCategory.items.map((item, index) => (
                    <div key={item.name} className="grid gap-2 px-4 py-4 sm:grid-cols-[minmax(0,1fr)_minmax(190px,0.75fr)] sm:items-center sm:px-6">
                      <div className="flex min-w-0 items-start gap-3">
                        <span className="mt-0.5 font-mono text-[10px] tabular-nums text-brand-primary/80">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <div className="min-w-0">
                          <h3 className="text-[13px] font-semibold text-foreground">{item.name}</h3>
                          <p className="mt-1 max-w-[560px] text-[11px] leading-relaxed text-muted">{item.detail}</p>
                        </div>
                      </div>
                      <div className="flex min-w-0 items-start gap-2 sm:pl-3">
                        <Check size={13} className="mt-0.5 shrink-0 text-brand-verified" aria-hidden="true" />
                        <div className="min-w-0">
                          <p className="text-[9px] font-semibold uppercase tracking-[0.1em] text-muted">When selected</p>
                          <p className="mt-1 break-words font-mono text-[10px] leading-relaxed text-foreground">{item.output}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border bg-surface px-4 py-3 sm:px-6">
                  <p className="text-[10px] leading-relaxed text-muted">
                    Optional choices are reflected in the generator's dependency and file output.
                  </p>
                  <a href="#explore-wizard" className="inline-flex items-center gap-1.5 text-[11px] font-medium text-brand-primary hover:underline">
                    Explore the wizard
                    <ArrowUpRight size={12} aria-hidden="true" />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </section>
  );
}
