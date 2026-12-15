"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Container } from "@/components/common/container";
import { categories } from "@/sections/capabilities/capabilities.data";

const outputStages = [
  {
    number: "01",
    label: "Inputs",
    title: "Start with the project you are actually building.",
    description: "Project type, language, styling and selected capabilities establish the requirements before the generator resolves the implementation.",
    details: [
      { label: "Project type", value: "Landing Page, Website or Dashboard" },
      { label: "Language", value: "JavaScript or TypeScript" },
      { label: "Styling", value: "Tailwind CSS v4 or Global CSS" },
      { label: "Capabilities", value: "Only the integrations selected for this project" },
    ],
  },
  {
    number: "02",
    label: "Resolve",
    title: "Turn those choices into a dependency plan.",
    description: "The generator resolves required and optional packages, provider wiring and conditional relationships. Unselected integrations stay out of the plan.",
    details: [
      { label: "Required packages", value: "The dependencies needed by the selected foundation" },
      { label: "Optional tools", value: "Added only when their capability is selected" },
      { label: "Conditional branches", value: "Related packages are included only when their conditions are met" },
      { label: "Provider wiring", value: "Configuration and providers follow the chosen tools" },
    ],
  },
  {
    number: "03",
    label: "Write",
    title: "Generate the architecture that matches the plan.",
    description: "The final project receives the selected source files, routes, providers and component integrations—not a generic bundle of every available option.",
    details: [
      { label: "Source files", value: "JavaScript or TypeScript extensions follow the language choice" },
      { label: "Routes and components", value: "Only the structures required by the selected project" },
      { label: "Providers", value: "The chosen integrations are connected through their required wiring" },
      { label: "Validation", value: "Supported checks run against the generated output" },
    ],
  },
];

const sampleMappings = [
  { input: "Motion selected", output: "motion · lib/motion/* · components/motion/reveal" },
  { input: "Motion omitted", output: "No Motion dependency or Motion integration files" },
  { input: "TypeScript selected", output: ".ts / .tsx source and tsc --noEmit validation" },
  { input: "Global CSS selected", output: "Global stylesheet; no Tailwind or shadcn path" },
];

export function WhatShapesOutputSection() {
  const prefersReduced = useReducedMotion();
  const [activeStage, setActiveStage] = useState(0);
  const storyRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: storyRef,
    offset: ["start start", "end end"],
  });
  const connectorProgress = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      aria-labelledby="capabilities-heading"
      className="relative isolate bg-surface py-14 sm:py-16 md:py-20 lg:py-24"
    >
      <Container>
        <div className="grid gap-7 lg:grid-cols-[minmax(0,0.94fr)_minmax(0,1.06fr)] lg:items-end lg:gap-16">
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
            Project type, language, styling and selected capabilities resolve into a matching dependency plan, provider wiring, configuration and source files. Follow the path from the first decision to the generated architecture.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(260px,0.78fr)_minmax(0,1.22fr)] lg:gap-16">
          <aside
            className="output-pinned-rail hidden min-w-0 lg:block"
            aria-label="Pinned overview of the three output stages"
          >
            <div className="output-pinned-rail__sticky sticky top-[100px]">
              <div
                className="relative overflow-hidden rounded-[4px] border border-border bg-surface-raised p-7"
                style={{ minHeight: "min(66vh, 560px)", maxHeight: "calc(100vh - 128px)" }}
              >
                <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-brand-primary">
                  Architecture trace / 01—03
                </p>
                <h3 className="mt-3 max-w-[260px] text-[21px] font-semibold leading-[1.15] tracking-[-0.035em] text-foreground">
                  From project choices to source files.
                </h3>
                <p className="mt-2 max-w-[270px] text-[11px] leading-[1.7] text-muted">
                  The map stays in view while each part of the process moves through the reading area.
                </p>

                <div className="relative mt-9 flex flex-col gap-8">
                  <span className="absolute bottom-4 left-[17px] top-4 w-px bg-border" aria-hidden="true" />
                  <motion.span
                    aria-hidden="true"
                    className="absolute bottom-4 left-[17px] top-4 w-px origin-top bg-brand-primary"
                    style={{ scaleY: prefersReduced ? 1 : connectorProgress }}
                  />

                  {outputStages.map((stage, index) => (
                    <div key={stage.number} className="relative flex items-start gap-4">
                      <span
                        aria-current={activeStage === index ? "step" : undefined}
                        className={
                          "relative z-10 flex size-[35px] shrink-0 items-center justify-center rounded-full border font-mono text-[10px] font-semibold transition-colors duration-300 " +
                          (activeStage === index
                            ? "border-brand-primary bg-brand-primary text-brand-primary-foreground"
                            : "border-border-strong bg-surface-raised text-muted")
                        }
                      >
                        {stage.number}
                      </span>
                      <div className="min-w-0 pt-0.5">
                        <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.15em] text-muted">
                          {stage.number} / {stage.label}
                        </p>
                        <p className="mt-1 text-[13px] font-semibold text-foreground">
                          {stage.label === "Inputs"
                            ? "Project requirements"
                            : stage.label === "Resolve"
                              ? "Dependency plan"
                              : "Generated architecture"}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="absolute inset-x-7 bottom-7 border-t border-border pt-4">
                  <p className="font-mono text-[9px] uppercase tracking-[0.13em] text-muted">
                    Reading now
                  </p>
                  <p className="mt-1 text-[12px] font-medium text-foreground" aria-live="polite">
                    {outputStages[activeStage].label}
                  </p>
                </div>
              </div>
            </div>
          </aside>

          <div ref={storyRef} className="min-w-0">
            {outputStages.map((stage, index) => (
              <motion.article
                key={stage.number}
                initial={prefersReduced ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.28 }}
                onViewportEnter={() => setActiveStage(index)}
                transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
                className="flex min-h-0 flex-col justify-center border-t border-border-strong py-11 first:border-t-0 lg:min-h-[60vh] lg:py-14"
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-brand-primary">
                    {stage.number}
                  </span>
                  <span className="h-px w-8 bg-brand-primary/60" aria-hidden="true" />
                  <p className="font-mono text-[9px] font-medium uppercase tracking-[0.16em] text-muted">
                    {stage.label}
                  </p>
                </div>

                <h3 className="mt-5 max-w-[560px] text-[clamp(1.45rem,2.35vw,2rem)] font-semibold leading-[1.14] tracking-[-0.04em] text-foreground">
                  {stage.title}
                </h3>
                <p className="mt-4 max-w-[560px] text-[12px] leading-[1.8] text-muted sm:text-[13px]">
                  {stage.description}
                </p>

                <div className="mt-8 grid gap-x-7 gap-y-5 sm:grid-cols-2">
                  {stage.details.map((detail) => (
                    <div key={detail.label} className="min-w-0 border-l border-border-strong pl-4">
                      <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-brand-primary">
                        {detail.label}
                      </p>
                      <p className="mt-1.5 text-[11px] leading-[1.7] text-foreground/85">
                        {detail.value}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        <div className="mt-16 grid gap-12 border-t border-border-strong pt-10 lg:grid-cols-[minmax(240px,0.72fr)_minmax(0,1.28fr)] lg:gap-16">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.16 }}
            transition={{ duration: 0.48 }}
            className="min-w-0"
          >
            <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.15em] text-brand-primary">
              Concrete consequences
            </p>
            <h3 className="mt-3 max-w-[360px] text-[21px] font-semibold leading-[1.15] tracking-[-0.035em] text-foreground">
              A choice has an explicit output.
            </h3>
            <p className="mt-2 max-w-[420px] text-[11px] leading-[1.75] text-muted">
              Selected and omitted options lead to different dependencies, file paths and validation behavior.
            </p>

            <div className="mt-6 divide-y divide-border border-y border-border">
              {sampleMappings.map((item) => (
                <div
                  key={item.input}
                  className="grid gap-1.5 py-3.5 sm:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] sm:gap-4"
                >
                  <p className="text-[11px] font-medium leading-[1.5] text-foreground">
                    {item.input}
                  </p>
                  <p className="break-words font-mono text-[9px] leading-[1.7] text-muted">
                    {item.output}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="min-w-0">
            <div className="mb-6">
              <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.15em] text-brand-primary">
                Capability index
              </p>
              <h3 className="mt-3 text-[21px] font-semibold leading-[1.15] tracking-[-0.035em] text-foreground">
                Supported choices, mapped to their output.
              </h3>
              <p className="mt-2 max-w-[540px] text-[11px] leading-[1.75] text-muted">
                Each group keeps its own purpose and lists the packages or source structures it contributes.
              </p>
            </div>

            <div className="grid gap-x-9 lg:grid-cols-2">
              {categories.map((category, index) => (
                <motion.article
                  key={category.id}
                  initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.42, delay: (index % 2) * 0.06 }}
                  className="min-w-0 border-t border-border py-5"
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <h4 className="text-[13px] font-semibold text-foreground">
                      {category.label}
                    </h4>
                    <span className="shrink-0 font-mono text-[8px] uppercase tracking-[0.12em] text-muted">
                      {category.items.length} choices
                    </span>
                  </div>
                  <p className="mt-2 text-[10px] leading-[1.7] text-muted">
                    {category.summary}
                  </p>

                  <ul className="mt-4 grid gap-4">
                    {category.items.map((item) => (
                      <li key={item.name} className="min-w-0 border-l border-border/70 pl-3">
                        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                          <p className="text-[10px] font-semibold text-foreground">
                            {item.name}
                          </p>
                          <span className="font-mono text-[8px] uppercase tracking-[0.1em] text-muted">
                            {item.effectLabel}
                          </span>
                        </div>
                        <p className="mt-1.5 text-[10px] leading-[1.65] text-muted">
                          {item.detail}
                        </p>
                        <p className="mt-1.5 break-words font-mono text-[9px] leading-[1.65] text-brand-primary/90">
                          {item.output}
                        </p>
                      </li>
                    ))}
                  </ul>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
