"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Container } from "@/components/common/container";
import { categories } from "@/sections/capabilities/capabilities.data";

const outputStages = [
  {
    number: "01",
    label: "Inputs",
    title: "Define the foundation before anything is added.",
    description:
      "The project shape, source language, styling path and selected capabilities establish the requirements the generator will work from.",
    details: [
      { label: "Project shape", value: "Landing Page, Website or Dashboard" },
      { label: "Language", value: "JavaScript or TypeScript" },
      { label: "Styling", value: "Tailwind CSS v4 or Global CSS" },
      { label: "Selection", value: "Only the capabilities chosen for this project" },
    ],
  },
  {
    number: "02",
    label: "Resolve",
    title: "Work out what belongs together — and what stays out.",
    description:
      "The selected foundation determines required packages, optional tools, conditional dependencies and the provider or configuration wiring they need.",
    details: [
      { label: "Foundation", value: "Packages required by the chosen project path" },
      { label: "Optional tools", value: "Added only when their capability is selected" },
      { label: "Conditional pairs", value: "Related integrations appear only when their conditions are met" },
      { label: "Application wiring", value: "Providers and configuration follow the selected tools" },
    ],
  },
  {
    number: "03",
    label: "Write",
    title: "Generate only the architecture the plan calls for.",
    description:
      "The output contains the matching source files, routes, components and integrations. Unselected capabilities do not leave unused packages or integration files behind.",
    details: [
      { label: "Source extensions", value: ".js / .jsx or .ts / .tsx" },
      { label: "Project structure", value: "Routes and components for the selected project shape" },
      { label: "Integration files", value: "Only the selected providers, stores and configuration" },
      { label: "Omitted options", value: "No unused dependency or capability-specific source" },
    ],
  },
];

const sampleMappings = [
  {
    input: "Motion selected or omitted",
    output:
      "Selected: motion, lib/motion/* and components/motion/reveal. Omitted: no Motion dependency or Motion-specific files.",
  },
  {
    input: "JavaScript or TypeScript",
    output:
      "JavaScript writes .js / .jsx. TypeScript writes .ts / .tsx and runs tsc --noEmit.",
  },
  {
    input: "React Hook Form + Zod",
    output:
      "The resolver integration is included only when both capabilities are selected. Zod can also be used independently.",
  },
  {
    input: "Tailwind CSS v4 or Global CSS",
    output:
      "Tailwind uses its v4 toolchain and enables the shadcn/ui path. Global CSS uses the stylesheet path without Tailwind or shadcn.",
  },
];

const capabilityCount = categories.reduce(
  (total, category) => total + category.items.length,
  0,
);

const chapterCount = categories.length;

const capabilityVisuals = {
  build: {
    heading: "The project foundation",
    image:
      "https://images.unsplash.com/photo-1680700688903-99102eaa0dcf?auto=format&fit=crop&fm=jpg&ixid=NHwxMjA3fDA%3D&ixlib=rb-4.1.0&q=60&w=3000",
    imagePosition: "center 48%",
  },
  state: {
    heading: "Application state and data",
    image:
      "https://images.pexels.com/photos/4330787/pexels-photo-4330787.jpeg?auto=compress&dpr=1&h=750&w=1260",
    imagePosition: "center 52%",
  },
  experience: {
    heading: "Interface behavior and experience",
    image:
      "https://images.pexels.com/photos/9841363/pexels-photo-9841363.jpeg?auto=compress&dpr=1&h=750&w=1260",
    imagePosition: "center 50%",
  },
  forms: {
    heading: "Form handling and validation",
    image:
      "https://images.pexels.com/photos/6169648/pexels-photo-6169648.jpeg?auto=compress&dpr=1&h=750&w=1260",
    imagePosition: "center 48%",
  },
  ui: {
    heading: "The interface system",
    image:
      "https://images.pexels.com/photos/38101249/pexels-photo-38101249/free-photo-of-industrial-light-switch-on-minimalist-wall.jpeg?auto=compress&dpr=1&h=750&w=1260",
    imagePosition: "center 50%",
  },
};

const revealEase = [0.22, 1, 0.36, 1];

function CapabilityItem({ item, index }) {
  return (
    <li className="min-w-0 py-4 sm:py-[18px]">
      <div className="grid min-w-0 gap-3 min-[1050px]:grid-cols-[minmax(0,1.08fr)_minmax(200px,0.92fr)] min-[1050px]:gap-5">
        <div className="min-w-0">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 shrink-0 font-mono text-[10px] tabular-nums text-brand-primary/85">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h5 className="min-w-0 text-[13px] font-semibold leading-[1.45] tracking-[-0.015em] text-foreground sm:text-sm">
              {item.name}
            </h5>
          </div>
          <p className="mt-2 pl-[27px] text-[12px] leading-[1.75] text-muted sm:text-[12.5px]">
            {item.detail}
          </p>
        </div>

        <div className="min-w-0 border-l-2 border-brand-primary/55 bg-surface/75 px-3 py-2.5 min-[1050px]:mt-0.5">
          <p className="mb-1.5 font-mono text-[9px] font-semibold uppercase tracking-[0.1em] text-muted">
            {item.effectLabel}
          </p>
          <code className="block break-words font-mono text-[11px] leading-[1.7] text-foreground/90 sm:text-[11.5px]">
            {item.output}
          </code>
        </div>
      </div>
    </li>
  );
}

function CapabilityProgressMarker({ index, status, prefersReduced }) {
  const isActive = status === "active";
  const isComplete = status === "complete";

  return (
    <span
      className={
        "relative inline-flex size-9 shrink-0 items-center justify-center overflow-visible rounded-[3px] border font-mono text-[9px] font-semibold tabular-nums transition-colors duration-200 motion-reduce:transition-none " +
        (isActive
          ? "border-transparent bg-surface-raised text-brand-primary"
          : isComplete
            ? "border-brand-primary/45 bg-brand-primary/5 text-brand-primary"
            : "border-border-strong bg-surface-raised text-muted")
      }
      aria-hidden="true"
    >
      <svg
        className="pointer-events-none absolute inset-0 size-full overflow-visible"
        viewBox="0 0 36 36"
        fill="none"
        focusable="false"
      >
        <motion.rect
          x="0.75"
          y="0.75"
          width="34.5"
          height="34.5"
          rx="2.5"
          stroke="currentColor"
          strokeWidth="1.2"
          pathLength={1}
          initial={prefersReduced ? false : { pathLength: 0, opacity: 0 }}
          animate={{
            pathLength: isActive ? 1 : 0,
            opacity: isActive ? 1 : 0,
          }}
          transition={{
            pathLength: {
              duration: prefersReduced ? 0 : 0.86,
              ease: "linear",
            },
            opacity: {
              duration: prefersReduced ? 0 : isActive ? 0.12 : 0.18,
            },
          }}
        />
      </svg>
      <span className="relative z-[1]">{String(index + 1).padStart(2, "0")}</span>
    </span>
  );
}

function CapabilityProgressStep({
  category,
  index,
  activeIndex,
  prefersReduced,
}) {
  const status =
    index < activeIndex
      ? "complete"
      : index === activeIndex
        ? "active"
        : "upcoming";
  const isActive = index === activeIndex;

  return (
    <li
      className={
        "flex min-w-0 shrink-0 items-center gap-3 transition-colors duration-200 motion-reduce:transition-none " +
        (isActive ? "text-foreground" : "text-muted")
      }
      aria-current={isActive ? "step" : undefined}
    >
      <CapabilityProgressMarker
        index={index}
        status={status}
        prefersReduced={prefersReduced}
      />
      <div className="hidden min-w-0 flex-1 min-[900px]:block">
        <p
          className={
            "text-[12px] leading-[1.35] tracking-[-0.01em] " +
            (isActive ? "font-semibold text-foreground" : "font-medium")
          }
        >
          {category.label}
        </p>
        <p
          className={
            "mt-1 font-mono text-[9px] uppercase leading-[1.4] tracking-[0.08em] " +
            (isActive ? "text-brand-primary" : "text-muted")
          }
        >
          {String(category.items.length).padStart(2, "0")} choices
        </p>
      </div>
      <span className="sr-only min-[900px]:hidden">
        {category.label}, {category.items.length} choices
        {isActive ? ", current chapter" : ""}
      </span>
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
    <li className="relative min-h-5 w-9 flex-1" aria-hidden="true">
      <span className="absolute bottom-0 left-[17px] top-0 w-px bg-border-strong/70" />
      <motion.span
        className="absolute bottom-0 left-4 top-0 w-[2px] origin-top rounded-full bg-brand-primary/85"
        style={{
          scaleY: prefersReduced ? 1 : segmentProgress,
        }}
      />
    </li>
  );
}

function CapabilityCategory({
  category,
  index,
  activeIndex,
  prefersReduced,
}) {
  const isActive = index === activeIndex;
  const story = capabilityVisuals[category.id];

  return (
    <article
      data-capability-chapter={category.id}
      data-active={isActive ? "true" : "false"}
      aria-labelledby={"capability-" + category.id + "-heading"}
      className="min-w-0 scroll-mt-32"
    >
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{
          duration: prefersReduced ? 0 : 0.48,
          ease: revealEase,
        }}
        className="min-w-0 rounded-[3px] border border-border-strong/85 bg-[color-mix(in_srgb,var(--surface-raised)_92%,transparent)] p-4 shadow-[0_22px_52px_-42px_rgba(20,19,15,0.44)] backdrop-blur-[24px] sm:p-5 md:p-6 dark:border-border-strong dark:bg-[color-mix(in_srgb,var(--surface-raised)_95%,transparent)] dark:shadow-[0_24px_58px_-42px_rgba(0,0,0,0.66)]"
      >
        <header className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.15em] text-brand-primary">
              Chapter {String(index + 1).padStart(2, "0")}
            </p>
            <span className="h-px w-5 bg-brand-primary/60" aria-hidden="true" />
            <span className="font-mono text-[9px] uppercase tracking-[0.11em] text-muted">
              {category.label}
            </span>
            <span className="ml-auto font-mono text-[9px] tabular-nums text-muted">
              {String(category.items.length).padStart(2, "0")} choices
            </span>
          </div>

          <h4
            id={"capability-" + category.id + "-heading"}
            className="mt-3 text-[clamp(1.3rem,2vw,1.75rem)] font-semibold leading-[1.14] tracking-[-0.04em] text-foreground"
          >
            {story.heading}
          </h4>
          <p className="mt-2.5 max-w-[680px] text-[12px] leading-[1.8] text-muted sm:text-[13px]">
            {category.summary}
          </p>
        </header>

        <ul className="mt-5 divide-y divide-border/80 border-y border-border/80">
          {category.items.map((item, itemIndex) => (
            <CapabilityItem
              key={item.name}
              item={item}
              index={itemIndex}
            />
          ))}
        </ul>
      </motion.div>
    </article>
  );
}

function CapabilityBackground({ activeIndex, prefersReduced }) {
  const activeCategory = categories[activeIndex];
  const activeVisual = capabilityVisuals[activeCategory.id];

  return (
    <div
      className="pointer-events-none sticky top-[88px] z-0 col-start-1 row-start-1 h-[min(58svh,28rem)] w-full self-start min-[768px]:top-[82px] min-[768px]:h-[clamp(26rem,66svh,40rem)] min-[1200px]:top-[108px] min-[1200px]:h-[clamp(32.5rem,72svh,47.5rem)] [@media(max-height:699px)]:relative [@media(max-height:699px)]:top-auto"
      aria-hidden="true"
    >
      <div className="isolate relative size-full overflow-hidden rounded-[3px] border border-border-strong/80 bg-surface-raised">
        {categories.map((category, index) => {
          const visual = capabilityVisuals[category.id];
          const active = index === activeIndex;

          return (
            <motion.img
              key={category.id}
              src={visual.image}
              alt=""
              loading={active ? "eager" : "lazy"}
              decoding="async"
              fetchPriority={active ? "high" : "auto"}
              style={{
                objectPosition: visual.imagePosition,
                zIndex: active ? 2 : 1,
              }}
              initial={false}
              animate={{
                opacity: active ? 1 : 0,
                scale: active ? 1 : 1.025,
              }}
              transition={{
                opacity: {
                  duration: prefersReduced ? 0 : 0.62,
                  ease: revealEase,
                },
                scale: {
                  duration: prefersReduced ? 0 : 0.72,
                  ease: revealEase,
                },
              }}
              className={
                "absolute inset-0 size-full object-cover " +
                "saturate-[0.68] sepia-[0.05] contrast-[1.02] " +
                "dark:grayscale-[0.12] dark:saturate-[0.55] dark:sepia-[0.1] dark:brightness-[0.78]"
              }
            />
          );
        })}
        <div className="absolute inset-0 bg-background/10 dark:bg-background/20" />
        <span className="absolute bottom-3 right-3 z-[3] border border-border-strong/80 bg-background/90 px-2 py-1.5 font-mono text-[9px] font-semibold tracking-[0.08em] text-foreground backdrop-blur-sm">
          {String(activeIndex + 1).padStart(2, "0")} /{" "}
          {String(chapterCount).padStart(2, "0")} · {activeVisual.heading}
        </span>
      </div>
    </div>
  );
}

export function WhatShapesOutputSection() {
  const prefersReduced = useReducedMotion();
  const [activeCapability, setActiveCapability] = useState(categories[0].id);
  const capabilityStackRef = useRef(null);

  const { scrollYProgress: capabilityProgress } = useScroll({
    target: capabilityStackRef,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    const content = capabilityStackRef.current;

    if (
      !content ||
      typeof window === "undefined" ||
      typeof IntersectionObserver === "undefined"
    ) {
      return undefined;
    }

    const chapters = Array.from(
      content.querySelectorAll("[data-capability-chapter]"),
    );

    if (!chapters.length) return undefined;

    const updateActiveChapter = () => {
      const readingLine = window.innerHeight * 0.48;
      const current = chapters
        .map((chapter) => {
          const rect = chapter.getBoundingClientRect();

          return {
            id: chapter.dataset.capabilityChapter,
            center: rect.top + rect.height / 2,
            visible:
              rect.bottom > readingLine * 0.55 &&
              rect.top < readingLine * 1.45,
          };
        })
        .filter((chapter) => chapter.visible)
        .sort(
          (a, b) =>
            Math.abs(a.center - readingLine) -
            Math.abs(b.center - readingLine),
        )[0];

      if (current?.id) {
        setActiveCapability((previous) =>
          previous === current.id ? previous : current.id,
        );
      }
    };

    const observer = new IntersectionObserver(updateActiveChapter, {
      root: null,
      rootMargin: "-28% 0px -32% 0px",
      threshold: [0, 0.08, 0.2, 0.4],
    });

    chapters.forEach((chapter) => observer.observe(chapter));
    updateActiveChapter();

    return () => observer.disconnect();
  }, []);

  const activeIndex = Math.max(
    0,
    categories.findIndex((category) => category.id === activeCapability),
  );

  return (
    <section
      aria-labelledby="capabilities-heading"
      className="relative isolate bg-background py-14 sm:py-16 md:py-20 lg:py-24"
    >
      <Container>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-end lg:gap-14">
          <div className="min-w-0">
            <p className="mb-4 flex items-center gap-3 font-mono text-[9px] font-medium uppercase tracking-[0.18em] text-muted">
              <span
                className="h-px w-6 bg-brand-primary/75"
                aria-hidden="true"
              />
              What shapes the output
            </p>
            <h2
              id="capabilities-heading"
              className="max-w-[740px] text-[clamp(2rem,3.7vw,3.05rem)] font-semibold leading-[1.06] tracking-[-0.052em] text-foreground"
            >
              Your choices change what the generator writes.
            </h2>
          </div>
          <p className="max-w-[590px] text-[13px] leading-[1.85] text-muted sm:text-[14px] lg:justify-self-end">
            Project type, language, styling and selected capabilities shape the
            dependency plan, provider wiring, configuration and source files.
            Follow the decisions first, then see the exact footprint each
            capability leaves in the generated project.
          </p>
        </div>

        <div className="mt-10 border-y border-border-strong lg:mt-12">
          <div className="grid min-w-0 min-[1100px]:grid-cols-3">
            {outputStages.map((stage, index) => (
              <motion.article
                key={stage.number}
                initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{
                  duration: prefersReduced ? 0 : 0.48,
                  delay: prefersReduced ? 0 : index * 0.07,
                  ease: revealEase,
                }}
                className={
                  "min-w-0 py-7 sm:py-8 min-[1100px]:px-6 min-[1100px]:py-9 " +
                  (index > 0
                    ? "border-t border-border min-[1100px]:border-l min-[1100px]:border-t-0"
                    : "")
                }
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-brand-primary">
                    {stage.number}
                  </span>
                  <span
                    className="h-px w-8 bg-brand-primary/60"
                    aria-hidden="true"
                  />
                  <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-muted">
                    {stage.label}
                  </p>
                </div>

                <h3 className="mt-4 max-w-[430px] text-[clamp(1.3rem,1.8vw,1.7rem)] font-semibold leading-[1.15] tracking-[-0.04em] text-foreground">
                  {stage.title}
                </h3>
                <p className="mt-3 max-w-[470px] text-[12px] leading-[1.8] text-muted sm:text-[13px]">
                  {stage.description}
                </p>

                <dl className="mt-6 grid min-w-0 gap-x-5 gap-y-4 sm:grid-cols-2 min-[1100px]:grid-cols-1 min-[1350px]:grid-cols-2">
                  {stage.details.map((detail) => (
                    <div
                      key={detail.label}
                      className="min-w-0 border-t border-border/80 pt-3"
                    >
                      <dt className="font-mono text-[9px] font-semibold uppercase tracking-[0.11em] text-brand-primary">
                        {detail.label}
                      </dt>
                      <dd className="mt-1.5 text-[12px] leading-[1.7] text-foreground/85">
                        {detail.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </motion.article>
            ))}
          </div>
        </div>

        <motion.section
          aria-labelledby="output-consequences-heading"
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{
            duration: prefersReduced ? 0 : 0.5,
            ease: revealEase,
          }}
          className="mt-14 border-b border-border-strong pb-10 pt-2 sm:mt-16 sm:pb-12"
        >
          <div className="grid gap-6 lg:grid-cols-[minmax(220px,0.7fr)_minmax(0,1.3fr)] lg:items-start lg:gap-12">
            <div className="min-w-0">
              <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.15em] text-brand-primary">
                Concrete consequences
              </p>
              <h3
                id="output-consequences-heading"
                className="mt-3 max-w-[370px] text-[clamp(1.35rem,2vw,1.7rem)] font-semibold leading-[1.15] tracking-[-0.035em] text-foreground"
              >
                Every choice has a specific output.
              </h3>
              <p className="mt-2.5 max-w-[430px] text-[12px] leading-[1.8] text-muted sm:text-[13px]">
                Selection is not just a label. It changes which packages,
                integration files and conditional setup are written — and
                which are deliberately left out.
              </p>
            </div>

            <div className="grid min-w-0 gap-x-8 sm:grid-cols-2">
              {sampleMappings.map((item, index) => (
                <motion.div
                  key={item.input}
                  initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: prefersReduced ? 0 : 0.38,
                    delay: prefersReduced ? 0 : index * 0.045,
                    ease: revealEase,
                  }}
                  className="min-w-0 border-t border-border/80 py-4 sm:py-5"
                >
                  <p className="text-[12px] font-semibold leading-[1.5] text-foreground sm:text-[13px]">
                    {item.input}
                  </p>
                  <p className="mt-2 break-words text-[12px] leading-[1.75] text-muted">
                    {item.output}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        <section
          aria-labelledby="capability-library-heading"
          className="mt-14 min-w-0 sm:mt-16"
        >
          <header className="grid min-w-0 gap-5 border-b border-border-strong pb-6 sm:pb-7 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-10">
            <div className="min-w-0">
              <p className="mb-3 flex items-center gap-2.5 font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-brand-primary">
                <span
                  className="h-px w-5 bg-brand-primary/75"
                  aria-hidden="true"
                />
                Capability architecture / five chapters
              </p>
              <h3
                id="capability-library-heading"
                className="max-w-[760px] text-[clamp(1.65rem,2.8vw,2.3rem)] font-semibold leading-[1.1] tracking-[-0.042em] text-foreground"
              >
                Choose only what this project calls for.
              </h3>
              <p className="mt-3 max-w-[720px] text-[12px] leading-[1.8] text-muted sm:text-[13px]">
                Each capability has a defined package, provider, configuration
                or source-file footprint. Follow the five groups to see what
                becomes part of the project when an option is selected.
              </p>
            </div>

            <div
              className="flex w-fit items-center gap-5 border-l border-border pl-4 sm:gap-6 sm:pl-5"
              aria-label="Capability catalogue totals"
            >
              <div>
                <p className="font-mono text-[22px] font-semibold tabular-nums tracking-[-0.04em] text-foreground">
                  {String(chapterCount).padStart(2, "0")}
                </p>
                <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
                  Groups
                </p>
              </div>
              <span
                className="h-8 w-px bg-border"
                aria-hidden="true"
              />
              <div>
                <p className="font-mono text-[22px] font-semibold tabular-nums tracking-[-0.04em] text-foreground">
                  {String(capabilityCount).padStart(2, "0")}
                </p>
                <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
                  Choices
                </p>
              </div>
            </div>
          </header>

          <div className="mt-7 grid min-w-0 grid-cols-[38px_minmax(0,1fr)] items-stretch gap-3 sm:mt-8 sm:gap-5 min-[900px]:grid-cols-[170px_minmax(0,1fr)] min-[1200px]:grid-cols-[220px_minmax(0,1fr)]">
            <aside
              className="relative min-w-0"
              aria-label="Capability chapter navigation"
            >
              <div className="sticky top-[88px] h-[clamp(16.25rem,62svh,34rem)] min-w-0 [@media(max-height:699px)]:relative [@media(max-height:699px)]:top-auto min-[768px]:top-[82px] min-[768px]:h-[clamp(26rem,66svh,40rem)] min-[1200px]:top-[108px] min-[1200px]:h-[clamp(32.5rem,72svh,47.5rem)]">
                <ol className="m-0 flex h-full list-none flex-col items-stretch justify-between gap-0 p-0">
                  {categories.map((category, index) => (
                    <Fragment key={category.id}>
                      <CapabilityProgressStep
                        category={category}
                        index={index}
                        activeIndex={activeIndex}
                        prefersReduced={prefersReduced}
                      />
                      {index < categories.length - 1 ? (
                        <CapabilityProgressSegment
                          index={index}
                          total={categories.length - 1}
                          scrollProgress={capabilityProgress}
                          prefersReduced={prefersReduced}
                        />
                      ) : null}
                    </Fragment>
                  ))}
                </ol>
              </div>
            </aside>

            <div className="relative grid min-w-0 items-start">
              <CapabilityBackground
                activeIndex={activeIndex}
                prefersReduced={prefersReduced}
              />
              <div
                className="relative z-10 col-start-1 row-start-1 flex min-w-0 flex-col gap-7 pb-2 sm:gap-8"
                ref={capabilityStackRef}
              >
                {categories.map((category, index) => (
                  <CapabilityCategory
                    key={category.id}
                    category={category}
                    index={index}
                    activeIndex={activeIndex}
                    prefersReduced={prefersReduced}
                  />
                ))}
              </div>
            </div>
          </div>

          <footer className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-border-strong pt-5 sm:flex-row sm:items-center">
            <p className="max-w-[760px] text-[11px] leading-[1.75] text-muted sm:text-[12px]">
              Capability support is conditional. The project foundation
              determines which packages, providers and source paths are
              included. Unselected options stay out of the generated output.
            </p>
            <a
              href="#explore-wizard"
              className="inline-flex min-h-9 shrink-0 items-center gap-2 text-[11px] font-semibold text-brand-primary transition-colors duration-200 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-4 focus-visible:ring-offset-background"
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
