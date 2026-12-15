"use client";

import { motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/common/container";
import { ValidationHeader } from "./validation-header";
import { ValidationPipeline } from "./validation-pipeline";
import { points } from "@/sections/reliability/reliability.data";

export function ValidationSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section aria-labelledby="validation-heading" className="validation-blueprint-scene relative isolate overflow-hidden bg-surface py-14 sm:py-16 lg:py-20">
      <div aria-hidden="true" className="validation-blueprint-art" />
      <Container className="relative z-10">
        <ValidationHeader prefersReduced={prefersReduced} />
        <ValidationPipeline prefersReduced={prefersReduced} />

        <div className="mt-12 border-t border-border-strong pt-7 sm:mt-14">
          <div className="mb-5 grid gap-3 sm:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] sm:items-end sm:gap-8">
            <div>
              <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-brand-primary">Failure handling</p>
              <h3 className="mt-2 text-[18px] font-semibold tracking-[-0.03em] text-foreground">Recovery behavior is part of the design.</h3>
            </div>
            <p className="max-w-[620px] text-[11px] leading-[1.75] text-muted sm:text-[12px]">
              The CLI distinguishes an incomplete generation from a validated project whose final move failed. Cleanup is best-effort, and already validated work is preserved.
            </p>
          </div>

          <div className="divide-y divide-border/80 border-y border-border/80">
            {points.map((point, index) => (
              <motion.article
                key={point.label}
                initial={prefersReduced ? false : { opacity: 0, y: 7 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.36, delay: prefersReduced ? 0 : index * 0.05 }}
                className="grid gap-2 py-4 sm:grid-cols-[minmax(160px,0.42fr)_minmax(0,1fr)] sm:gap-7 sm:py-5"
              >
                <p className="pt-0.5 text-[9px] font-semibold uppercase leading-5 tracking-[0.12em] text-muted">{point.label}</p>
                <div className="min-w-0">
                  <h4 className="text-[12px] font-semibold text-foreground sm:text-[13px]">{point.title}</h4>
                  <p className="mt-1 text-[10px] leading-[1.75] text-muted sm:text-[11px]">{point.description}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
