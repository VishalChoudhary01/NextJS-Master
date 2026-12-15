"use client";

import { useEffect, useRef, useState } from "react";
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

const capabilityCount = categories.reduce(
  (total, category) => total + category.items.length,
  0,
);

function CapabilityItem({ item, index }) {
  return (
    <li className="capability-library__item">
      <div className="grid min-w-0 gap-2.5 lg:grid-cols-[minmax(0,1.08fr)_minmax(180px,0.92fr)] lg:gap-4">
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

const capabilityVisuals = {
  build: {
    id: "build",
    heading: "A foundation built from deliberate choices.",
    caption: "The project starts with a stable base: language, styling and the tooling that shapes the source.",
    image: "https://images.unsplash.com/photo-1680700688903-99102eaa0dcf?auto=format&fit=crop&fm=jpg&ixid=NHwxMjA3fDA%3D&ixlib=rb-4.1.0&q=60&w=3000",
    imagePosition: "center 48%",
  },
  state: {
    id: "state",
    heading: "Separate stores. Connected data.",
    caption: "Client state and server data have different jobs, with a clear path between them.",
    image: "https://images.pexels.com/photos/4330787/pexels-photo-4330787.jpeg?auto=compress&dpr=1&h=750&w=1260",
    imagePosition: "center 52%",
  },
  experience: {
    id: "experience",
    heading: "Behavior that moves with the product.",
    caption: "Motion, scrolling and theme support shape how an interface feels without forcing every project to carry them.",
    image: "https://images.pexels.com/photos/9841363/pexels-photo-9841363.jpeg?auto=compress&dpr=1&h=750&w=1260",
    imagePosition: "center 50%",
  },
  forms: {
    id: "forms",
    heading: "A clear path from input to validation.",
    caption: "Form state and schema rules stay independent until a project needs them to work together.",
    image: "https://images.pexels.com/photos/6169648/pexels-photo-6169648.jpeg?auto=compress&dpr=1&h=750&w=1260",
    imagePosition: "center 48%",
  },
  ui: {
    id: "ui",
    heading: "Small interface parts. A coherent system.",
    caption: "Primitives, controls and icon libraries give the interface a consistent vocabulary.",
    image: "https://images.pexels.com/photos/38101249/pexels-photo-38101249/free-photo-of-industrial-light-switch-on-minimalist-wall.jpeg?auto=compress&dpr=1&h=750&w=1260",
    imagePosition: "center 50%",
  },
};

function CapabilityProgressRing({ index, progress, prefersReduced }) {
  return (
    <span
      className="capability-library__progress-ring"
      role="img"
      aria-label={`Chapter ${String(index + 1).padStart(2, "0")} reading progress`}
    >
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <circle
          className="capability-library__progress-track"
          cx="20"
          cy="20"
          r="17"
          pathLength="1"
        />
        <motion.circle
          className="capability-library__progress-fill"
          cx="20"
          cy="20"
          r="17"
          pathLength="1"
          strokeDasharray="1 1"
          style={{
            strokeDashoffset: prefersReduced ? 1 : ringProgress,
          }}
        />
      </svg>
      <span>{String(index + 1).padStart(2, "0")}</span>
    </span>
  );
}

function CapabilityProgressStep({
  category,
  index,
  active,
  chapterRef,
  prefersReduced,
}) {
  const { scrollYProgress } = useScroll({
    target: chapterRef,
    offset: ["start 0.82", "end 0.22"],
  });
  const ringProgress = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <li
      className="capability-library__progress-step"
      data-active={active ? "true" : "false"}
      aria-current={active ? "step" : undefined}
    >
      <CapabilityProgressRing
        index={index}
        progress={ringProgress}
        prefersReduced={prefersReduced}
      />
      <div className="min-w-0 flex-1">
        <p className="capability-library__progress-step-label">
          {category.label}
        </p>
        <p className="capability-library__progress-step-count">
          {String(category.items.length).padStart(2, "0")} choices
        </p>
      </div>
      <span
        className="capability-library__progress-step-state"
        aria-hidden="true"
      />
    </li>
  );
}

function CapabilityCategory({
  category,
  index,
  prefersReduced,
  story,
  active,
  chapterRef,
}) {
  const { scrollYProgress } = useScroll({
    target: chapterRef,
    offset: ["start 0.82", "end 0.22"],
  });
  const ringProgress = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <motion.article
      ref={chapterRef}
      data-capability-chapter={category.id}
      data-active={active ? "true" : "false"}
      initial={prefersReduced ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.46, ease: [0.22, 1, 0.36, 1] }}
      className="capability-library__category min-w-0"
    >
      <div className="capability-library__chapter-backdrop" aria-hidden="true">
        <motion.img
          className="capability-library__chapter-image"
          data-scene={story.id}
          src={story.image}
          alt=""
          loading={index === 0 ? "eager" : "lazy"}
          decoding="async"
          style={{ objectPosition: story.imagePosition }}
          initial={false}
          animate={{ opacity: active ? 1 : 0.72 }}
          transition={{
            duration: prefersReduced ? 0 : 0.6,
            ease: [0.22, 1, 0.36, 1],
          }}
        />
      </div>

      <div className="capability-library__glass-panel">
        <div className="capability-library__chapter-heading">
          <CapabilityProgressRing
            index={index}
            progress={ringProgress}
            prefersReduced={prefersReduced}
          />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.15em] text-brand-primary">
                Chapter {String(index + 1).padStart(2, "0")}
              </p>
              <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-muted">
                {String(category.items.length).padStart(2, "0")} choices
              </span>
            </div>
            <h4
              id={`capability-${category.id}-heading`}
              className="mt-1.5 text-[clamp(1.22rem,1.8vw,1.65rem)] font-semibold leading-[1.16] tracking-[-0.035em] text-foreground"
            >
              {story.heading}
            </h4>
            <p className="mt-2 max-w-[620px] text-[11px] leading-[1.75] text-muted sm:text-[12px]">
              {category.summary}
            </p>
          </div>
        </div>

        <ul className="capability-library__items mt-5">
          {category.items.map((item, itemIndex) => (
            <CapabilityItem key={item.name} item={item} index={itemIndex} />
          ))}
        </ul>
      </div>
    </motion.article>
  );
}

export function WhatShapesOutputSection() {
  const prefersReduced = useReducedMotion();
  const [activeStage, setActiveStage] = useState(0);
  const [activeCapability, setActiveCapability] = useState("build");
  const storyRef = useRef(null);
  const capabilityStoryRef = useRef(null);
  const capabilityChapterRefs = useRef(
    categories.map(() => ({ current: null })),
  );
  const { scrollYProgress } = useScroll({
    target: storyRef,
    offset: ["start start", "end end"],
  });
  const connectorProgress = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const { scrollYProgress: capabilityProgress } = useScroll({
    target: capabilityStoryRef,
    offset: ["start start", "end end"],
  });
  const capabilityConnectorProgress = useTransform(
    capabilityProgress,
    [0, 1],
    [0, 1],
  );

  useEffect(() => {
    const story = capabilityStoryRef.current;
    if (!story || typeof IntersectionObserver === "undefined") return undefined;

    const chapters = story.querySelectorAll("[data-capability-chapter]");
    if (!chapters.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        const chapterId = current?.target?.dataset?.capabilityChapter;
        if (chapterId) setActiveCapability(chapterId);
      },
      {
        root: null,
        rootMargin: "-44% 0px -44% 0px",
        threshold: [0, 0.01],
      },
    );

    chapters.forEach((chapter) => observer.observe(chapter));
    return () => observer.disconnect();
  }, []);

  const activeVisual = capabilityVisuals[activeCapability] || capabilityVisuals.build;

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
          <header className="capability-library__intro">
            <div className="min-w-0">
              <p className="mb-3 flex items-center gap-2.5 font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-brand-primary">
                <span className="h-px w-5 bg-brand-primary/75" aria-hidden="true" />
                Capability architecture / five chapters
              </p>
              <h3
                id="capability-library-heading"
                className="max-w-[720px] text-[clamp(1.55rem,2.6vw,2.15rem)] font-semibold leading-[1.12] tracking-[-0.04em] text-foreground"
              >
                Choose what the project needs. Leave the rest out.
              </h3>
              <p className="mt-3 max-w-[700px] text-[11px] leading-[1.8] text-muted sm:text-[12px]">
                Follow five capability stories, from the project foundation to the
                interface. Every option maps to its dependency, configuration or generated
                source output; nothing is treated as enabled by default.
              </p>
            </div>
            <div
              className="capability-library__totals"
              aria-label="Capability catalogue totals"
            >
              <div>
                <p className="font-mono text-[20px] font-semibold tabular-nums tracking-[-0.04em] text-foreground">
                  {String(categories.length).padStart(2, "0")}
                </p>
                <p className="mt-0.5 font-mono text-[8px] uppercase tracking-[0.12em] text-muted">
                  Chapters
                </p>
              </div>
              <span aria-hidden="true" />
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

          <div
            ref={capabilityStoryRef}
            className="capability-library__layout"
          >
            <aside
              className="capability-library__progress-column"
              aria-label="Capability reading progress"
            >
              <div className="capability-library__progress-sticky">
                <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-brand-primary">
                  Reading progress
                </p>
                <h4 className="mt-3 max-w-[230px] text-[19px] font-semibold leading-[1.2] tracking-[-0.035em] text-foreground">
                  Five steps. One considered foundation.
                </h4>
                <p className="mt-2 max-w-[250px] text-[11px] leading-[1.7] text-muted">
                  Scroll through each capability group to see what it adds to the generated project.
                </p>

                <ol className="capability-library__progress-list">
                  <span className="capability-library__progress-track" aria-hidden="true" />
                  <motion.span
                    className="capability-library__progress-fill"
                    aria-hidden="true"
                    style={{
                      scaleY: prefersReduced ? 0 : capabilityConnectorProgress,
                    }}
                  />
                  {categories.map((category, index) => (
                    <CapabilityProgressStep
                      key={category.id}
                      category={category}
                      index={index}
                      active={activeCapability === category.id}
                      chapterRef={capabilityChapterRefs.current[index]}
                      prefersReduced={prefersReduced}
                    />
                  ))}
                </ol>

                <div className="capability-library__progress-current" aria-live="polite">
                  <span>Currently exploring</span>
                  <strong>
                    {categories.find((category) => category.id === activeCapability)?.label ||
                      categories[0].label}
                  </strong>
                </div>
              </div>
            </aside>

            <div className="capability-library__chapters">
              {categories.map((category, index) => (
                <CapabilityCategory
                  key={category.id}
                  category={category}
                  index={index}
                  story={capabilityVisuals[category.id]}
                  active={activeCapability === category.id}
                  chapterRef={capabilityChapterRefs.current[index]}
                  prefersReduced={prefersReduced}
                />
              ))}
            </div>
          </div>

          <footer className="capability-library__footer">
            <p className="max-w-[760px] text-[10px] leading-[1.7] text-muted">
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
        </section>
      </Container>
    </section>
  );
}
