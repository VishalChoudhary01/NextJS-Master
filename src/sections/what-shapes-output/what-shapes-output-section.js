"use client";

import { motion, useReducedMotion } from "motion/react";
import { Code2, Database, Sparkles, ClipboardList, PanelsTopLeft } from "lucide-react";
import { Container } from "@/components/common/container";
import { categories } from "@/sections/capabilities/capabilities.data";

const categoryIcons = {
  code: Code2,
  database: Database,
  sparkles: Sparkles,
  form: ClipboardList,
  layout: PanelsTopLeft,
};

const sampleMappings = [
  { input: "Motion selected", output: "motion · lib/motion/* · components/motion/reveal" },
  { input: "Motion omitted", output: "No Motion dependency or Motion integration files" },
  { input: "TypeScript selected", output: ".ts / .tsx source and tsc --noEmit validation" },
  { input: "Global CSS selected", output: "Global stylesheet; no Tailwind or shadcn path" },
];

export function WhatShapesOutputSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section aria-labelledby="capabilities-heading" className="relative isolate overflow-hidden bg-surface py-14 sm:py-16 md:py-20 lg:py-24">
      <div aria-hidden="true" className="output-map-art" />
      <Container>
        <div className="relative z-10 grid gap-7 lg:grid-cols-[minmax(0,0.94fr)_minmax(0,1.06fr)] lg:items-end lg:gap-16">
          <div>
            <p className="mb-4 flex items-center gap-3 font-mono text-[9px] font-medium uppercase tracking-[0.18em] text-muted">
              <span className="h-px w-6 bg-brand-primary/75" aria-hidden="true" />
              What shapes the output
            </p>
            <h2 id="capabilities-heading" className="max-w-[700px] text-[clamp(1.9rem,3.5vw,2.85rem)] font-semibold leading-[1.08] tracking-[-0.05em] text-foreground">
              Your choices change what the generator writes.
            </h2>
          </div>
          <p className="max-w-[540px] text-[13px] leading-[1.85] text-muted sm:text-[14px] lg:justify-self-end">
            Project type, language, styling and selected capabilities resolve into a matching dependency plan, provider wiring, configuration and source files. This is the output map behind the CLI—not another place to configure it.
          </p>
        </div>

        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.42 }}
          className="relative z-10 mt-10 grid overflow-hidden border-y border-border-strong md:grid-cols-[minmax(0,0.9fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] md:items-stretch"
        >
          <div className="py-5 md:pr-5">
            <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-brand-primary">01 / Inputs</p>
            <h3 className="mt-2 text-[14px] font-semibold text-foreground">Project requirements</h3>
            <p className="mt-2 text-[11px] leading-[1.7] text-muted">Landing Page, Website or Dashboard; JavaScript or TypeScript; Tailwind CSS v4 or Global CSS; chosen integrations.</p>
          </div>
          <div className="hidden items-center px-3 text-brand-primary/70 md:flex" aria-hidden="true">→</div>
          <div className="border-t border-border py-5 md:border-t-0 md:border-l md:px-5">
            <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-brand-primary">02 / Resolve</p>
            <h3 className="mt-2 text-[14px] font-semibold text-foreground">Dependency plan</h3>
            <p className="mt-2 text-[11px] leading-[1.7] text-muted">Required packages, optional tools, conditional utilities and provider/configuration dependencies.</p>
          </div>
          <div className="hidden items-center px-3 text-brand-primary/70 md:flex" aria-hidden="true">→</div>
          <div className="border-t border-border py-5 md:border-t-0 md:border-l md:pl-5">
            <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-brand-primary">03 / Write</p>
            <h3 className="mt-2 text-[14px] font-semibold text-foreground">Generated architecture</h3>
            <p className="mt-2 text-[11px] leading-[1.7] text-muted">Only the files, routes, providers and component integrations required by the selected options.</p>
          </div>
        </motion.div>

        <div className="relative z-10 mt-9 grid gap-8 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:gap-14">
          <div className="min-w-0">
            <h3 className="text-[14px] font-semibold text-foreground">A choice has an explicit consequence.</h3>
            <p className="mt-1.5 max-w-[480px] text-[11px] leading-relaxed text-muted">Conditional branches change the generated output; unused packages and integrations are omitted.</p>
            <div className="mt-5 border-t border-border/80">
              {sampleMappings.map((item) => (
                <div key={item.input} className="grid gap-1.5 border-b border-border/80 py-3 sm:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] sm:gap-4">
                  <p className="text-[10px] font-medium text-foreground">{item.input}</p>
                  <p className="break-words font-mono text-[9px] leading-[1.7] text-muted">{item.output}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="min-w-0 border-t border-border-strong pt-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <h3 className="mb-4 text-[14px] font-semibold text-foreground">Supported capability map</h3>
            <div className="divide-y divide-border/80">
              {categories.map((category) => {
                const Icon = categoryIcons[category.icon];
                return (
                  <div key={category.id} className="grid gap-3 py-4 first:pt-0 sm:grid-cols-[minmax(115px,0.34fr)_minmax(0,1fr)] sm:gap-5">
                    <div className="flex items-start gap-2">
                      <Icon size={14} className="mt-0.5 shrink-0 text-brand-primary" aria-hidden="true" />
                      <div>
                        <h4 className="text-[11px] font-semibold text-foreground">{category.label}</h4>
                        <p className="mt-1 text-[9px] leading-relaxed text-muted">{category.summary}</p>
                      </div>
                    </div>
                    <ul className="grid gap-x-4 gap-y-3 sm:grid-cols-2">
                      {category.items.map((item) => (
                        <li key={item.name} className="min-w-0">
                          <p className="text-[10px] font-semibold text-foreground">{item.name}</p>
                          <p className="mt-1 text-[10px] leading-[1.65] text-muted">{item.detail}</p>
                          <p className="mt-1 break-words font-mono text-[9px] leading-[1.6] text-brand-primary/90">{item.output}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
