"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/common/container";
import { ExamplesHeader } from "./examples-header";
import { ExampleCard } from "./example-card";
import { FolderPreview } from "./folder-preview";
import { examples } from "./project-examples.data";

const contentIn = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
  },
};

export function ProjectExamplesSection() {
  const [selected, setSelected] = useState("landing");
  const prefersReduced = useReducedMotion();
  const activeExample = examples.find((example) => example.id === selected) || examples[0];

  return (
    <section
      aria-labelledby="examples-heading"
      className="relative overflow-hidden bg-background py-14 sm:py-16 md:py-20 lg:py-24"
    >
      <Container>
        <ExamplesHeader prefersReduced={prefersReduced} />

        <div
          className="mb-8 grid grid-cols-1 sm:grid-cols-3 sm:border-b sm:border-border/60"
          role="group"
          aria-label="Choose a project configuration example"
        >
          {examples.map((example) => (
            <ExampleCard
              key={example.id}
              example={example}
              isActive={selected === example.id}
              onSelect={() => setSelected(example.id)}
            />
          ))}
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:gap-14">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeExample.id}
              initial={prefersReduced ? false : "hidden"}
              animate="visible"
              exit={prefersReduced ? undefined : { opacity: 0, y: -5 }}
              variants={contentIn}
              className="min-w-0"
            >
              <p className="mb-3 font-mono text-[9px] font-medium uppercase tracking-[0.18em] text-brand-primary">
                {activeExample.type}
              </p>
              <h3 className="max-w-[520px] text-[clamp(1.45rem,2.5vw,2.15rem)] font-semibold leading-[1.12] tracking-[-0.045em] text-foreground">
                {activeExample.headline}
              </h3>
              <p className="mt-4 max-w-[510px] text-[13px] leading-[1.8] text-muted sm:text-sm">
                {activeExample.description}
              </p>

              <div className="mt-7 grid grid-cols-2 gap-x-5 gap-y-4 border-y border-border/60 py-5">
                <div>
                  <p className="text-[9px] font-medium uppercase tracking-[0.15em] text-muted/65">Language</p>
                  <p className="mt-1.5 text-[12px] font-medium text-foreground">{activeExample.language}</p>
                </div>
                <div>
                  <p className="text-[9px] font-medium uppercase tracking-[0.15em] text-muted/65">Styling</p>
                  <p className="mt-1.5 text-[12px] font-medium text-foreground">{activeExample.styling}</p>
                </div>
                <div>
                  <p className="text-[9px] font-medium uppercase tracking-[0.15em] text-muted/65">Code quality</p>
                  <p className="mt-1.5 text-[12px] font-medium text-foreground">{activeExample.quality}</p>
                </div>
                <div>
                  <p className="text-[9px] font-medium uppercase tracking-[0.15em] text-muted/65">Structure</p>
                  <p className="mt-1.5 text-[12px] font-medium text-foreground">{activeExample.structureLabel}</p>
                </div>
              </div>

              <div className="mt-6">
                <p className="mb-3 text-[9px] font-semibold uppercase tracking-[0.15em] text-muted/65">
                  {activeExample.selectionLabel}
                </p>
                <div className="flex flex-wrap gap-2">
                  {activeExample.selections.map((item) => (
                    <span
                      key={item}
                      className="border border-border/70 bg-surface px-2.5 py-1.5 text-[10px] text-foreground/80"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <p className="mt-7 text-[10px] leading-relaxed text-muted/70">
                Example configuration, not a fixed preset. Every choice can be changed in the CLI before generation.
              </p>
            </motion.div>
          </AnimatePresence>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1], delay: 0.06 }}
            className="min-w-0"
          >
            <AnimatePresence mode="wait" initial={false}>
              <FolderPreview
                key={activeExample.id}
                example={activeExample}
                prefersReduced={prefersReduced}
              />
            </AnimatePresence>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
