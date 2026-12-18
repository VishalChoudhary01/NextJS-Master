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
      className="bg-surface py-14 sm:py-16 lg:py-20"
    >
      <Container>
        <CapabilitiesHeader prefersReduced={prefersReduced} />

        <div className="grid items-start gap-4 lg:grid-cols-[208px_minmax(0,1fr)] lg:gap-7">
          <nav
            aria-label="Capability categories"
            className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-2 lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0 lg:pb-0"
          >
            {categories.map((category, index) => {
              const Icon = icons[category.icon];
              const active = category.id === activeId;

              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveId(category.id)}
                  aria-pressed={active}
                  aria-controls="capability-detail"
                  className={
                    "relative inline-flex min-h-10 shrink-0 items-center gap-2.5 border px-3 py-2.5 text-left text-[11px] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface lg:w-full " +
                    (active
                      ? "border-border bg-surface-raised text-foreground"
                      : "border-transparent text-muted hover:border-border/70 hover:bg-surface-raised/60 hover:text-foreground")
                  }
                >
                  {active ? (
                    <span className="absolute bottom-2 left-0 top-2 w-[2px] bg-brand-primary" aria-hidden="true" />
                  ) : null}
                  <Icon size={15} className={active ? "text-brand-primary" : "text-muted"} aria-hidden="true" />
                  <span className="whitespace-nowrap font-medium">{category.label}</span>
                  <span className="ml-auto hidden font-mono text-[9px] tabular-nums text-muted lg:inline">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </button>
              );
            })}
          </nav>

          <div
            id="capability-detail"
            className="min-w-0 overflow-hidden rounded-[4px] border border-border bg-surface-raised"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeCategory.id}
                layout
                initial={prefersReduced ? false : { opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
                transition={{
                  opacity: { duration: 0.18, ease: [0.22, 1, 0.36, 1] },
                  y: { duration: 0.18, ease: [0.22, 1, 0.36, 1] },
                  layout: { duration: prefersReduced ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] },
                }}
              >
                <div className="border-b border-border px-4 py-4 sm:px-6 sm:py-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-[3px] bg-brand-primary/10 text-brand-primary">
                        <ActiveIcon size={16} aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-brand-primary">
                          {activeCategory.shortLabel} / output mapping
                        </p>
                        <h3 className="mt-0.5 text-[14px] font-semibold text-foreground">{activeCategory.label}</h3>
                      </div>
                    </div>
                    <span className="shrink-0 font-mono text-[9px] tabular-nums text-muted">
                      {String(activeCategory.items.length).padStart(2, "0")} supported paths
                    </span>
                  </div>
                  <p className="mt-3 max-w-[650px] text-[12px] leading-relaxed text-muted">
                    {activeCategory.summary}
                  </p>
                </div>

                <div className="divide-y divide-border/80">
                  {activeCategory.items.map((item, index) => (
                    <motion.div
                      key={item.name}
                      layout
                      className="grid gap-3 px-4 py-4 sm:grid-cols-[minmax(0,1.15fr)_minmax(200px,0.85fr)] sm:items-center sm:px-6"
                    >
                      <div className="flex min-w-0 items-start gap-3">
                        <span className="mt-0.5 w-5 shrink-0 text-right font-mono text-[9px] tabular-nums text-brand-primary/80">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <div className="min-w-0">
                          <h4 className="text-[12px] font-semibold text-foreground">{item.name}</h4>
                          <p className="mt-1 max-w-[560px] text-[11px] leading-relaxed text-muted">{item.detail}</p>
                        </div>
                      </div>
                      <div className="min-w-0 border-l border-border pl-8 sm:pl-4">
                        <p className="text-[9px] font-semibold uppercase tracking-[0.1em] text-muted">
                          {item.effectLabel}
                        </p>
                        <p className="mt-1 break-words font-mono text-[10px] leading-relaxed text-foreground">
                          {item.output}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border bg-surface px-4 py-3 sm:px-6">
                  <p className="max-w-[540px] text-[10px] leading-relaxed text-muted">
                    These are supported output paths, not a bundle enabled by default. Conditional choices depend on the project configuration.
                  </p>
                  <a
                    href="#explore-wizard"
                    className="inline-flex min-h-8 shrink-0 items-center gap-1.5 text-[11px] font-medium text-brand-primary transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
                  >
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
