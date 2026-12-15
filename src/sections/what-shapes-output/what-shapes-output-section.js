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
    description:
      "Project type, language, styling and selected capabilities establish the requirements before the generator resolves the implementation.",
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
    description:
      "The generator resolves required and optional packages, provider wiring and conditional relationships. Unselected integrations stay out of the plan.",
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
    description:
      "The final project receives the selected source files, routes, providers and component integrations—not a generic bundle of every available option.",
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

const capabilityColumns = [
  ["build", "state"],
  ["experience", "forms", "ui"],
].map((ids) =>
  ids
    .map((id) => categories.find((category) => category.id === id))
    .filter(Boolean),
);

const capabilityCount = categories.reduce(
  (total, category) => total + category.items.length,
  0,
);

function CapabilityItem({ item, index }) {
  return (
    <li className="capability-library__item">
      <div className="grid min-w-0 gap-2.5 sm:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] sm:gap-4">
        <div className="min-w-0">
          <div className="flex items-start gap-2.5">
            <span className="mt-[2px] shrink-0 font-mono text-[9px] tabular-nums text-brand-primary/80">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h5 className="min-w-0 text-[12px] font-semibold leading-[1.45] text-foreground">
              {item.name}
            </h5>
          </div>
          <p className="mt-1.5 pl-[22px] text-[10px] leading-[1.7] text-muted sm:text-[10.5px]">
            {item.detail}
          </p>
        </div>

        <div className="capability-library__output min-w-0 sm:mt-0.5">
          <p className="mb-1 font-mono text-[8px] font-semibold uppercase tracking-[0.1em] text-muted">
            {item.effectLabel}
          </p>
          <code className="block break-words font-mono text-[9px] leading-[1.65] text-foreground/85">
            {item.output}
          </code>
        </div>
      </div>
    </li>
  );
}

function CapabilityCategory({ category, index, prefersReduced }) {
  return (
    <motion.article
      initial={prefersReduced ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.46,
        delay: (index % 2) * 0.055,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="capability-library__category min-w-0"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="font-mono text-[9px] font-semibold tabular-nums text-brand-primary">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h4 className="text-[14px] font-semibold tracking-[-0.015em] text-foreground">
            {category.label}
          </h4>
        </div>
        <span className="shrink-0 font-mono text-[8px] uppercase tracking-[0.12em] text-muted">
          {String(category.items.length).padStart(2, "0")} choices
        </span>
      </div>

      <p className="mt-2 max-w-[520px] text-[10.5px] leading-[1.7] text-muted">
        {category.summary}
      </p>

      <ul className="mt-3.5">
        {category.items.map((item, itemIndex) => (
          <CapabilityItem key={item.name} item={item} index={itemIndex} />
        ))}
      </ul>
    </motion.article>
  );
}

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
            <h2
              id="capabilities-heading"
              className="max-w-[700px] text-[clamp(1.9rem,3.5vw,2.85rem)] font-semibold leading-[1.08] tracking-[-0.05em] text-foreground"
            >
              Your choices change what the generator writes.
            </h2>
          </div>
          <p className="max-w-[540px] text-[13px] leading-[1.85] text-muted sm:text-[14px] lg:justify-self-end">
            Project type, language, styling and selected capabilities resolve into a matching
            dependency plan, provider wiring, configuration and source files. Follow the path from
            the first decision to the generated architecture.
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
                  The map stays in view while each part of the process moves through the reading
                  area.
                </p>

                <div className="relative mt-9 flex flex-col gap-8">
                  <span
                    className="absolute bottom-4 left-[17px] top-4 w-px bg-border"
                    aria-hidden="true"
                  />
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

        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 border-y border-border-strong py-8 sm:py-9"
        >
          <div className="grid gap-6 lg:grid-cols-[minmax(220px,0.7fr)_minmax(0,1.3fr)] lg:items-start lg:gap-12">
            <div className="min-w-0">
              <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.15em] text-brand-primary">
                Concrete consequences
              </p>
              <h3 className="mt-3 max-w-[360px] text-[21px] font-semibold leading-[1.15] tracking-[-0.035em] text-foreground">
                A choice has an explicit output.
              </h3>
              <p className="mt-2 max-w-[420px] text-[11px] leading-[1.75] text-muted">
                Selected and omitted options lead to different dependencies, file paths and
                validation behavior.
              </p>
            </div>

            <div className="grid min-w-0 gap-x-8 sm:grid-cols-2">
              {sampleMappings.map((item, index) => (
                <div
                  key={item.input}
                  className={
                    "min-w-0 border-t border-border/80 py-4 " +
                    (index < 2 ? "sm:border-t-0 sm:pt-0" : "")
                  }
                >
                  <p className="text-[11px] font-semibold leading-[1.5] text-foreground">
                    {item.input}
                  </p>
                  <p className="mt-1.5 break-words font-mono text-[9px] leading-[1.7] text-muted">
                    {item.output}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        <section
          aria-labelledby="capability-library-heading"
          className="capability-library mt-14 sm:mt-16"
        >
          <div className="capability-library__art" aria-hidden="true">
            <svg viewBox="0 0 1440 900" preserveAspectRatio="none" focusable="false">
              <g fill="none" stroke="var(--border-strong)" strokeWidth="1.15" strokeLinecap="square">
                <path d="M150 309 H172 V457 H232" />
                <path d="M150 383 H172" />
                <path d="M150 457 H232" />
                <path d="M150 531 H172" />
                <path d="M150 605 H172 V457" />
                <path d="M172 309 V605" strokeOpacity=".52" />
                <path d="M1268 300 V640" strokeOpacity=".62" />
                <path d="M1268 320 H1288 M1268 386 H1288 M1268 452 H1288 M1268 518 H1288 M1268 584 H1288" />
              </g>

              <g fill="var(--surface-raised)" fillOpacity=".74" stroke="var(--border-strong)" strokeWidth="1">
                <rect x="26" y="288" width="124" height="42" rx="2" />
                <rect x="26" y="362" width="124" height="42" rx="2" />
                <rect x="26" y="436" width="124" height="42" rx="2" />
                <rect x="26" y="510" width="124" height="42" rx="2" />
                <rect x="26" y="584" width="124" height="42" rx="2" />
              </g>

              <g fill="var(--muted)" fontFamily="var(--font-ibm-plex-mono), monospace" fontSize="8.5" letterSpacing=".7">
                <text x="36" y="313">01</text>
                <text x="36" y="387">02</text>
                <text x="36" y="461">03</text>
                <text x="36" y="535">04</text>
                <text x="36" y="609">05</text>
                <text x="60" y="313">BUILD</text>
                <text x="60" y="387">STATE</text>
                <text x="60" y="461">EXPERIENCE</text>
                <text x="60" y="535">FORMS</text>
                <text x="60" y="609">UI</text>
                <text x="26" y="264" fontSize="8" letterSpacing="1.4">CAPABILITY INPUTS</text>
              </g>

              <g fill="var(--brand-primary)">
                <rect x="137" y="304" width="5" height="10" />
                <rect x="137" y="378" width="5" height="10" />
                <rect x="137" y="452" width="5" height="10" />
                <rect x="137" y="526" width="5" height="10" />
                <rect x="137" y="600" width="5" height="10" />
                <circle cx="172" cy="457" r="3.5" />
                <circle cx="1268" cy="452" r="3.5" />
              </g>

              <g>
                <rect x="1288" y="282" width="128" height="358" rx="2" fill="var(--surface-raised)" fillOpacity=".8" stroke="var(--border-strong)" />
                <path d="M1288 312 H1416" stroke="var(--border-strong)" strokeWidth="1" />
                <text x="1300" y="302" fill="var(--brand-primary)" fontFamily="var(--font-ibm-plex-mono), monospace" fontSize="7.5" letterSpacing=".8">GENERATED OUTPUT</text>

                <g fill="var(--muted)" fontFamily="var(--font-ibm-plex-mono), monospace" fontSize="8.1">
                  <text x="1316" y="337">package.json</text>
                  <text x="1316" y="403">src / app</text>
                  <text x="1316" y="469">components</text>
                  <text x="1316" y="535">providers</text>
                  <text x="1316" y="601">config</text>
                </g>
                <g fill="none" stroke="var(--border-strong)" strokeWidth="1">
                  <path d="M1301 329 h8 v8 h-8 z M1305 329 v-3 h8" />
                  <path d="M1301 395 h8 v8 h-8 z M1305 395 v-3 h8" />
                  <path d="M1301 461 h8 v8 h-8 z M1305 461 v-3 h8" />
                  <path d="M1301 527 h8 v8 h-8 z M1305 527 v-3 h8" />
                  <path d="M1301 593 h8 v8 h-8 z M1305 593 v-3 h8" />
                  <path d="M1288 320 H1278 M1288 386 H1278 M1288 452 H1278 M1288 518 H1278 M1288 584 H1278" strokeOpacity=".7" />
                </g>
                <g fill="var(--brand-primary)" fillOpacity=".92">
                  <rect x="1404" y="328" width="4" height="4" />
                  <rect x="1404" y="394" width="4" height="4" />
                  <rect x="1404" y="460" width="4" height="4" />
                  <rect x="1404" y="526" width="4" height="4" />
                  <rect x="1404" y="592" width="4" height="4" />
                </g>
              </g>
            </svg>
          </div>
          <div className="capability-library__surface relative">
            <header className="grid gap-5 border-b border-border px-5 py-6 sm:px-7 sm:py-7 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:px-9 lg:py-9">
              <div className="min-w-0">
                <p className="mb-3 flex items-center gap-2.5 font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-brand-primary">
                  <span className="h-px w-5 bg-brand-primary/75" aria-hidden="true" />
                  Capability architecture / catalogue
                </p>
                <h3
                  id="capability-library-heading"
                  className="max-w-[650px] text-[clamp(1.55rem,2.6vw,2.15rem)] font-semibold leading-[1.12] tracking-[-0.04em] text-foreground"
                >
                  Choose what the project needs. Leave the rest out.
                </h3>
                <p className="mt-3 max-w-[620px] text-[11px] leading-[1.8] text-muted sm:text-[12px]">
                  Five groups organize the supported capabilities. Every option maps to its
                  dependency, configuration or generated source output; none is presented as a
                  bundle enabled by default.
                </p>
              </div>

              <div className="flex items-center gap-5 border-t border-border pt-4 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
                <div>
                  <p className="font-mono text-[20px] font-semibold tabular-nums tracking-[-0.04em] text-foreground">
                    {String(categories.length).padStart(2, "0")}
                  </p>
                  <p className="mt-0.5 font-mono text-[8px] uppercase tracking-[0.12em] text-muted">
                    Groups
                  </p>
                </div>
                <span className="h-8 w-px bg-border" aria-hidden="true" />
                <div>
                  <p className="font-mono text-[20px] font-semibold tabular-nums tracking-[-0.04em] text-foreground">
                    {String(capabilityCount).padStart(2, "0")}
                  </p>
                  <p className="mt-0.5 font-mono text-[8px] uppercase tracking-[0.12em] text-muted">
                    Choices
                  </p>
                </div>
              </div>
            </header>

            <div className="grid min-w-0 gap-8 px-5 py-2 sm:px-7 lg:grid-cols-2 lg:gap-0 lg:px-9">
              {capabilityColumns.map((column, columnIndex) => (
                <div
                  key={columnIndex === 0 ? "foundation-and-state" : "experience-and-interface"}
                  className={
                    "min-w-0 space-y-7 py-5 sm:space-y-8 sm:py-7 " +
                    (columnIndex === 1
                      ? "border-t border-border lg:border-l lg:border-t-0 lg:pl-8"
                      : "lg:pr-8")
                  }
                >
                  {column.map((category, categoryIndex) => (
                    <CapabilityCategory
                      key={category.id}
                      category={category}
                      index={columnIndex === 0 ? categoryIndex : categoryIndex + 2}
                      prefersReduced={prefersReduced}
                    />
                  ))}
                </div>
              ))}
            </div>

            <footer className="flex flex-wrap items-start justify-between gap-3 border-t border-border bg-surface/70 px-5 py-4 sm:px-7 lg:px-9">
              <p className="max-w-[720px] text-[10px] leading-[1.7] text-muted">
                Capability support is conditional. The selected project foundation determines
                which packages, providers and source paths are included in the generated output.
              </p>
              <a
                href="#explore-wizard"
                className="inline-flex min-h-8 shrink-0 items-center gap-1.5 text-[10px] font-medium text-brand-primary transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
              >
                Explore the wizard
                <span aria-hidden="true">↗</span>
              </a>
            </footer>
          </div>
        </section>
      </Container>
    </section>
  );
}
