"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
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
      <div className="grid min-w-0 gap-2.5 lg:grid-cols-[minmax(0,1.08fr)_minmax(190px,0.92fr)] lg:gap-4">
        <div className="min-w-0">
          <div className="flex items-start gap-2.5">
            <span className="mt-[2px] shrink-0 font-mono text-[9px] tabular-nums text-brand-primary/80">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h5 className="min-w-0 text-[12px] font-semibold leading-[1.45] text-foreground">
              {item.name}
            </h5>
          </div>
          <p className="mt-1.5 pl-[22px] text-[10px] leading-[1.65] text-muted sm:text-[10.5px]">
            {item.detail}
          </p>
        </div>

        <div className="capability-library__output min-w-0 sm:mt-0.5">
          <p className="mb-1 font-mono text-[8px] font-semibold uppercase tracking-[0.1em] text-muted">
            {item.effectLabel}
          </p>
          <code className="block break-words font-mono text-[9px] leading-[1.6] text-foreground/85">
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

function CapabilityProgressRing({
  index,
  progress,
  status,
  prefersReduced,
}) {
  const dashOffset =
    status === "complete"
      ? 0
      : status === "upcoming" || prefersReduced
        ? 1
        : progress ?? 1;

  return (
    <span
      className="capability-library__progress-ring"
      data-status={status}
      aria-hidden="true"
    >
      <svg viewBox="0 0 40 40">
        <circle
          className="capability-library__progress-ring-track"
          cx="20"
          cy="20"
          r="17"
          pathLength="1"
        />
        <motion.circle
          className="capability-library__progress-ring-fill"
          cx="20"
          cy="20"
          r="17"
          pathLength="1"
          strokeDasharray="1 1"
          style={{ strokeDashoffset: dashOffset }}
        />
      </svg>
      <span>{String(index + 1).padStart(2, "0")}</span>
    </span>
  );
}

function CapabilityProgressStep({
  category,
  index,
  activeIndex,
  progress,
  prefersReduced,
}) {
  const status =
    index < activeIndex ? "complete" : index === activeIndex ? "active" : "upcoming";

  return (
    <li
      className="capability-library__progress-step"
      data-active={index === activeIndex ? "true" : "false"}
      aria-current={index === activeIndex ? "step" : undefined}
    >
      <CapabilityProgressRing
        index={index}
        progress={progress}
        status={status}
        prefersReduced={prefersReduced}
      />
      <div className="capability-library__progress-step-copy">
        <p className="capability-library__progress-step-label">
          {category.label}
        </p>
        <p className="capability-library__progress-step-count">
          {String(category.items.length).padStart(2, "0")} choices
        </p>
      </div>
    </li>
  );
}

function CapabilityProgressSegment({
  index,
  total,
  scrollProgress,
  prefersReduced,
}) {
  const start = index / total;
  const end = (index + 1) / total;
  const segmentProgress = useTransform(scrollProgress, [start, end], [0, 1]);

  return (
    <li className="capability-library__progress-segment" aria-hidden="true">
      <span className="capability-library__progress-segment-track" />
      <motion.span
        className="capability-library__progress-segment-fill"
        style={{
          scaleY: prefersReduced ? 0 : segmentProgress,
          scaleX: prefersReduced ? 0 : segmentProgress,
        }}
      />
    </li>
  );
}

function CapabilityChapterPanel({
  category,
  index,
  story,
  status,
  progress,
  prefersReduced,
  headingId,
}) {
  return (
    <article className="capability-library__glass-panel" aria-labelledby={headingId}>
      <header className="capability-library__chapter-heading">
        <CapabilityProgressRing
          index={index}
          progress={progress}
          status={status}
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
            id={headingId}
            className="mt-1.5 text-[clamp(1.22rem,1.8vw,1.65rem)] font-semibold leading-[1.16] tracking-[-0.035em] text-foreground"
          >
            {story.heading}
          </h4>
          <p className="mt-2 max-w-[620px] text-[11px] leading-[1.75] text-muted sm:text-[12px]">
            {category.summary}
          </p>
        </div>
      </header>

      <ul className="capability-library__items mt-5">
        {category.items.map((item, itemIndex) => (
          <CapabilityItem key={item.name} item={item} index={itemIndex} />
        ))}
      </ul>
    </article>
  );
}

function ResponsiveCapabilityChapter({
  category,
  index,
  activeIndex,
  story,
  chapterRef,
  prefersReduced,
}) {
  const { scrollYProgress } = useScroll({
    target: chapterRef,
    offset: ["start 0.82", "end 0.24"],
  });
  const progress = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const status =
    index < activeIndex ? "complete" : index === activeIndex ? "active" : "upcoming";

  return (
    <article
      ref={chapterRef}
      data-capability-responsive={category.id}
      className="capability-library__responsive-chapter"
    >
      <div className="capability-library__responsive-image" aria-hidden="true">
        <img
          src={story.image}
          alt=""
          loading={index === 0 ? "eager" : "lazy"}
          decoding="async"
          style={{ objectPosition: story.imagePosition }}
        />
        <span />
      </div>
      <CapabilityChapterPanel
        category={category}
        index={index}
        story={story}
        status={status}
        progress={progress}
        prefersReduced={prefersReduced}
        headingId={"capability-" + category.id + "-heading"}
      />
    </article>
  );
}

export function WhatShapesOutputSection() {
  const prefersReduced = useReducedMotion();
  const [activeCapability, setActiveCapability] = useState("build");
  const desktopTriggersRef = useRef(null);
  const responsiveChaptersRef = useRef(null);
  const responsiveChapterRefs = useRef(
    categories.map(() => ({ current: null })),
  );

  const { scrollYProgress: capabilityProgress } = useScroll({
    target: desktopTriggersRef,
    offset: ["start 0.72", "end 0.28"],
  });

  useEffect(() => {
    if (typeof window === "undefined" || typeof IntersectionObserver === "undefined") {
      return undefined;
    }

    const desktopQuery = window.matchMedia(
      "(min-width: 1280px) and (min-height: 760px)",
    );
    let observer;

    const connectObserver = () => {
      if (observer) observer.disconnect();

      const isDesktopStory = desktopQuery.matches;
      const root = isDesktopStory
        ? desktopTriggersRef.current
        : responsiveChaptersRef.current;
      if (!root) return;

      const selector = isDesktopStory
        ? "[data-capability-trigger]"
        : "[data-capability-responsive]";
      const chapters = Array.from(root.querySelectorAll(selector));
      if (!chapters.length) return;

      observer = new IntersectionObserver(
        (entries) => {
          const current = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

          const chapterId =
            current?.target?.dataset?.capabilityTrigger ||
            current?.target?.dataset?.capabilityResponsive;

          if (chapterId) setActiveCapability(chapterId);
        },
        {
          root: null,
          rootMargin: "-42% 0px -42% 0px",
          threshold: [0, 0.08, 0.2, 0.4],
        },
      );

      chapters.forEach((chapter) => observer.observe(chapter));
    };

    connectObserver();
    desktopQuery.addEventListener("change", connectObserver);

    return () => {
      if (observer) observer.disconnect();
      desktopQuery.removeEventListener("change", connectObserver);
    };
  }, []);

  const activeIndex = Math.max(
    0,
    categories.findIndex((category) => category.id === activeCapability),
  );
  const activeCategory = categories[activeIndex] || categories[0];
  const activeStory = capabilityVisuals[activeCategory.id] || capabilityVisuals.build;
  const activeRingProgress = useTransform(
    capabilityProgress,
    [activeIndex / categories.length, (activeIndex + 1) / categories.length],
    [1, 0],
  );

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

        <div className="mt-12 grid border-y border-border-strong lg:grid-cols-3">
          {outputStages.map((stage, index) => (
            <motion.article
              key={stage.number}
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.46,
                delay: index * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={
                "min-w-0 py-8 lg:px-7 lg:py-9 " +
                (index > 0 ? "border-t border-border lg:border-l lg:border-t-0" : "")
              }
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

              <h3 className="mt-4 max-w-[420px] text-[clamp(1.25rem,1.8vw,1.65rem)] font-semibold leading-[1.14] tracking-[-0.04em] text-foreground">
                {stage.title}
              </h3>
              <p className="mt-3 max-w-[460px] text-[11px] leading-[1.8] text-muted sm:text-[12px]">
                {stage.description}
              </p>

              <div className="mt-6 grid gap-x-5 gap-y-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {stage.details.map((detail) => (
                  <div key={detail.label} className="min-w-0 border-l border-border-strong pl-3.5">
                    <p className="font-mono text-[8px] font-semibold uppercase tracking-[0.12em] text-brand-primary">
                      {detail.label}
                    </p>
                    <p className="mt-1.5 text-[10px] leading-[1.7] text-foreground/85">
                      {detail.value}
                    </p>
                  </div>
                ))}
              </div>
            </motion.article>
          ))}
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

          <div className="capability-library__layout">
            <aside
              className="capability-library__progress-column"
              aria-label="Capability reading progress"
            >
              <div className="capability-library__progress-sticky">
                <div className="capability-library__progress-intro">
                  <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-brand-primary">
                    Reading progress
                  </p>
                  <h4 className="mt-3 max-w-[250px] text-[19px] font-semibold leading-[1.2] tracking-[-0.035em] text-foreground">
                    Five steps. One considered foundation.
                  </h4>
                  <p className="mt-2 max-w-[260px] text-[11px] leading-[1.7] text-muted">
                    Each chapter adds a deliberate part of the generated project. The scene and
                    reading panel stay together while you move through the choices.
                  </p>
                </div>

                <ol className="capability-library__progress-list">
                  {categories.map((category, index) => (
                    <Fragment key={category.id}>
                      <CapabilityProgressStep
                        category={category}
                        index={index}
                        activeIndex={activeIndex}
                        progress={activeRingProgress}
                        prefersReduced={prefersReduced}
                      />
                      {index < categories.length - 1 && (
                        <CapabilityProgressSegment
                          index={index}
                          total={categories.length - 1}
                          scrollProgress={capabilityProgress}
                          prefersReduced={prefersReduced}
                        />
                      )}
                    </Fragment>
                  ))}
                </ol>

                <div className="capability-library__progress-current" aria-live="polite">
                  <span>Currently exploring</span>
                  <strong>{activeCategory.label}</strong>
                </div>

                <div className="capability-library__tablet-progress">
                  <ol>
                    {categories.map((category, index) => {
                      const status =
                        index < activeIndex
                          ? "complete"
                          : index === activeIndex
                            ? "active"
                            : "upcoming";
                      return (
                        <li key={category.id} data-status={status}>
                          <CapabilityProgressRing
                            index={index}
                            progress={null}
                            status={status}
                            prefersReduced={prefersReduced}
                          />
                          <span>{category.shortLabel || category.label}</span>
                        </li>
                      );
                    })}
                  </ol>
                  <div className="capability-library__tablet-progress-bars">
                    {categories.map((category, index) => (
                      <span
                        key={category.id}
                        data-status={
                          index < activeIndex
                            ? "complete"
                            : index === activeIndex
                              ? "active"
                              : "upcoming"
                        }
                      />
                    ))}
                  </div>
                </div>

                <div className="capability-library__mobile-progress" aria-hidden="true">
                  <div className="capability-library__mobile-progress-copy">
                    <span>Chapter {String(activeIndex + 1).padStart(2, "0")} / 05</span>
                    <strong>{activeCategory.label}</strong>
                  </div>
                  <div className="capability-library__mobile-progress-bars">
                    {categories.map((category, index) => (
                      <span
                        key={category.id}
                        data-status={
                          index < activeIndex
                            ? "complete"
                            : index === activeIndex
                              ? "active"
                              : "upcoming"
                        }
                      />
                    ))}
                  </div>
                </div>
              </div>
            </aside>

            <div className="capability-library__desktop-story">
              <div className="capability-library__scene-stage">
                {categories.map((category, index) => {
                  const story = capabilityVisuals[category.id];
                  const active = activeIndex === index;

                  return (
                    <motion.img
                      key={story.id}
                      className="capability-library__scene-image"
                      src={story.image}
                      alt=""
                      aria-hidden="true"
                      loading="eager"
                      decoding="async"
                      fetchPriority={index === 0 ? "high" : "auto"}
                      style={{ objectPosition: story.imagePosition }}
                      initial={false}
                      animate={{
                        opacity: active ? 1 : 0,
                        scale: active ? 1 : 1.018,
                      }}
                      transition={{
                        duration: prefersReduced ? 0 : 0.58,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    />
                  );
                })}
                <div className="capability-library__scene-wash" aria-hidden="true" />
                <div className="capability-library__scene-panel">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={activeCategory.id}
                      className="capability-library__scene-panel-motion"
                      initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
                      transition={{
                        duration: prefersReduced ? 0 : 0.32,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <CapabilityChapterPanel
                        category={activeCategory}
                        index={activeIndex}
                        story={activeStory}
                        status="active"
                        progress={activeRingProgress}
                        prefersReduced={prefersReduced}
                        headingId="capability-stage-heading"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              <div
                ref={desktopTriggersRef}
                className="capability-library__chapter-triggers"
                aria-hidden="true"
              >
                {categories.map((category) => (
                  <div
                    key={category.id}
                    data-capability-trigger={category.id}
                    className="capability-library__chapter-trigger"
                  />
                ))}
              </div>
            </div>

            <div
              ref={responsiveChaptersRef}
              className="capability-library__responsive-chapters"
            >
              {categories.map((category, index) => (
                <ResponsiveCapabilityChapter
                  key={category.id}
                  category={category}
                  index={index}
                  activeIndex={activeIndex}
                  story={capabilityVisuals[category.id]}
                  chapterRef={responsiveChapterRefs.current[index]}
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
