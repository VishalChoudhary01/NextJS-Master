"use client";

import { motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/common/container";
import { ExamplesHeader } from "./examples-header";
import { FolderPreview } from "./folder-preview";
import { examples, generatorSnapshot } from "./project-examples.data";

const primaryExample = examples[0];
const supportingExamples = examples.slice(1);

export function ProjectExamplesSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      aria-labelledby="examples-heading"
      className="project-examples-scene relative isolate overflow-hidden bg-background py-14 sm:py-16 md:py-20 lg:py-24"
    >
      <div aria-hidden="true" className="project-examples-art" />
      <Container className="relative z-10">
        <ExamplesHeader prefersReduced={prefersReduced} />

        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:gap-14">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.44, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0"
          >
            <p className="mb-3 font-mono text-[9px] font-medium uppercase tracking-[0.18em] text-brand-primary">
              {primaryExample.type}
            </p>
            <h3 className="max-w-[520px] text-[clamp(1.45rem,2.5vw,2.15rem)] font-semibold leading-[1.12] tracking-[-0.045em] text-foreground">
              {primaryExample.headline}
            </h3>
            <p className="mt-4 max-w-[510px] text-[13px] leading-[1.8] text-muted sm:text-sm">
              {primaryExample.description}
            </p>

            <div className="mt-7 grid grid-cols-2 gap-x-5 gap-y-4 border-y border-border/60 py-5">
              <div><p className="text-[9px] font-medium uppercase tracking-[0.15em] text-muted/65">Language</p><p className="mt-1.5 text-[12px] font-medium text-foreground">{primaryExample.language}</p></div>
              <div><p className="text-[9px] font-medium uppercase tracking-[0.15em] text-muted/65">Styling</p><p className="mt-1.5 text-[12px] font-medium text-foreground">{primaryExample.styling}</p></div>
              <div><p className="text-[9px] font-medium uppercase tracking-[0.15em] text-muted/65">Code quality</p><p className="mt-1.5 text-[12px] font-medium text-foreground">{primaryExample.quality}</p></div>
              <div><p className="text-[9px] font-medium uppercase tracking-[0.15em] text-muted/65">Structure</p><p className="mt-1.5 text-[12px] font-medium text-foreground">{primaryExample.structureLabel}</p></div>
            </div>

            <div className="mt-6">
              <p className="mb-3 text-[9px] font-semibold uppercase tracking-[0.15em] text-muted/65">Selected sections and capabilities</p>
              <div className="flex flex-wrap gap-x-3 gap-y-2">
                {primaryExample.selections.map((item) => <span key={item} className="border-b border-border/70 pb-1 text-[10px] text-foreground/80">{item}</span>)}
              </div>
            </div>

            <p className="mt-7 text-[10px] leading-relaxed text-muted/70">
              Representative configuration from NextJS Master Setup v{generatorSnapshot.packageVersion}; available choices can be changed in the CLI.
            </p>
          </motion.div>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1], delay: prefersReduced ? 0 : 0.06 }}
            className="min-w-0"
          >
            <FolderPreview example={primaryExample} prefersReduced={prefersReduced} />
          </motion.div>
        </div>

        <div className="mt-12 border-t border-border-strong">
          <div className="grid gap-0 md:grid-cols-2 md:divide-x md:divide-border">
            {supportingExamples.map((example, index) => (
              <motion.article
                key={example.id}
                initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.24 }}
                transition={{ duration: 0.4, delay: prefersReduced ? 0 : index * 0.06 }}
                className={index === 0 ? "min-w-0 py-6 md:pr-9" : "min-w-0 border-t border-border py-6 md:border-t-0 md:pl-9"}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.15em] text-brand-primary">{example.label}</p>
                  <span className="text-[9px] text-muted">{example.type}</span>
                </div>
                <h3 className="mt-2 text-[16px] font-semibold tracking-[-0.025em] text-foreground">{example.headline}</h3>
                <p className="mt-2 max-w-[520px] text-[11px] leading-[1.75] text-muted">{example.description}</p>
                <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-border/70 pt-3 sm:grid-cols-3">
                  <div><p className="text-[8px] font-medium uppercase tracking-[0.12em] text-muted/65">Language</p><p className="mt-1 text-[10px] text-foreground">{example.language}</p></div>
                  <div><p className="text-[8px] font-medium uppercase tracking-[0.12em] text-muted/65">Styling</p><p className="mt-1 text-[10px] text-foreground">{example.styling}</p></div>
                  <div><p className="text-[8px] font-medium uppercase tracking-[0.12em] text-muted/65">Quality</p><p className="mt-1 text-[10px] text-foreground">{example.quality}</p></div>
                </div>
                <div className="mt-3 flex flex-wrap gap-x-2 gap-y-1.5">
                  {example.selections.map((item) => <span key={item} className="text-[9px] text-muted">{item}</span>)}
                </div>
                <p className="mt-3 font-mono text-[9px] leading-relaxed text-muted/65">
                  {example.paths.filter((path) => path.startsWith("src/app/")).slice(0, 3).join(" · ")}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
