"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Blocks, SlidersHorizontal } from "lucide-react";
import { Container } from "@/components/common/container";
import { SectionEyebrow } from "@/components/shared/section-eyebrow";
import { categories } from "@/sections/capabilities/capabilities.data";

const outputStages = [
  {
    number: "01",
    label: "Configure",
    title: "Set the project foundation and choose what you need.",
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
    label: "Prepare",
    title: "Resolve dependencies and integrations around those choices.",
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
    label: "Generate",
    title: "Write a project that matches the setup you selected.",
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

const areaCount = categories.length;

const capabilityVisuals = {
  build: {
    image:
      "/images/capabilites/build.png",
    imagePosition: "center 48%",
    imageLabel: "PROJECT FOUNDATION",
  },
  state: {
    image:
      "/images/capabilites/states.png",
    imagePosition: "center 52%",
    imageLabel: "STATE & DATA",
  },
  experience: {
    image:
      "/images/capabilites/experience.png",
    imagePosition: "center 50%",
    imageLabel: "INTERFACE EXPERIENCE",
  },
  forms: {
    image:
      "/images/capabilites/form.png",
    imagePosition: "center 48%",
    imageLabel: "FORMS & VALIDATION",
  },
  ui: {
    image:
      "/images/capabilites/ui.png",
    imagePosition: "center 50%",
    imageLabel: "UI FOUNDATION",
  },
};

const revealEase = [0.22, 1, 0.36, 1];

function RollingMetricDigits({ value, isInView, prefersReduced, delay = 0 }) {
  const digits = String(value).padStart(2, "0");

  return (
    <span className="inline-flex items-baseline font-mono tabular-nums" aria-hidden="true">
      {Array.from(digits, (character, index) => {
        const digit = Number(character);

        return (
          <span
            key={`digit-${index}`}
            className="inline-block h-[1em] overflow-hidden align-bottom"
          >
            <motion.span
              initial={{ y: "0em" }}
              animate={{ y: isInView || prefersReduced ? `-${digit}em` : "0em" }}
              transition={{
                duration: prefersReduced ? 0 : 0.88,
                delay: prefersReduced ? 0 : delay + index * 0.065,
                ease: revealEase,
              }}
              className="flex flex-col leading-none"
            >
              {Array.from({ length: 10 }, (_, number) => (
                <span key={number} className="block h-[1em] leading-none">
                  {number}
                </span>
              ))}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
}

function CapabilityLibraryStats({ areaCount, capabilityCount, prefersReduced }) {
  const statsRef = useRef(null);
  const isInView = useInView(statsRef, { once: true, amount: 0.65 });

  return (
    <motion.div
      ref={statsRef}
      initial={prefersReduced ? false : { opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.65 }}
      transition={{
        duration: prefersReduced ? 0 : 0.48,
        ease: revealEase,
      }}
      className="flex w-full items-end gap-5 border-t border-border/80 pt-4 sm:gap-7 lg:w-auto lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0"
      aria-label={`${String(areaCount).padStart(2, "0")} areas and ${String(capabilityCount).padStart(2, "0")} available options`}
    >
      <div className="min-w-0">
        <p className="whitespace-nowrap text-[clamp(1.9rem,2.5vw,2.25rem)] font-medium leading-[0.95] tracking-[-0.065em] text-foreground">
          <RollingMetricDigits
            value={areaCount}
            isInView={isInView}
            prefersReduced={prefersReduced}
            delay={0.24}
          />
        </p>
        <p className="mt-2 flex items-center gap-1.5 font-mono text-[9px] font-semibold uppercase tracking-[0.13em] text-muted">
          <span className="h-px w-3 bg-brand-primary/75" aria-hidden="true" />
          Areas
        </p>
      </div>

      <span className="mb-0.5 h-9 w-px shrink-0 bg-border" aria-hidden="true" />

      <div className="min-w-0">
        <p className="whitespace-nowrap text-[clamp(1.9rem,2.5vw,2.25rem)] font-medium leading-[0.95] tracking-[-0.065em] text-foreground">
          <RollingMetricDigits
            value={capabilityCount}
            isInView={isInView}
            prefersReduced={prefersReduced}
            delay={0.34}
          />
        </p>
        <p className="mt-2 flex items-center gap-1.5 font-mono text-[9px] font-semibold uppercase tracking-[0.13em] text-muted">
          <span className="h-px w-3 bg-brand-primary/75" aria-hidden="true" />
          Options
        </p>
      </div>
    </motion.div>
  );
}

function CapabilityItem({ item, index }) {
  return (
    <li className="min-w-0 py-4 sm:py-[18px]">
      <div className="grid min-w-0 gap-3 min-[1050px]:grid-cols-[minmax(0,1.08fr)_minmax(180px,0.92fr)] min-[1050px]:gap-5">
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

        <div className="min-w-0 border-l-2 border-brand-primary/55 bg-surface px-3 py-2.5 min-[1050px]:mt-0.5">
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
        "relative inline-flex size-9 shrink-0 items-center justify-center overflow-visible rounded-[3px] border font-mono text-[9px] font-semibold tabular-nums backdrop-blur-none transition-colors duration-200 motion-reduce:transition-none " +
        (isActive
          ? "border-brand-primary/65 bg-background/85 text-brand-primary dark:bg-background/55"
          : isComplete
            ? "border-brand-primary/40 bg-surface-raised/75 text-brand-primary dark:bg-surface-raised/35"
            : "border-border/65 bg-surface-raised/60 text-muted dark:bg-surface-raised/20")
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
          className="stroke-brand-primary"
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
  onSelect,
}) {
  const status =
    index < activeIndex
      ? "complete"
      : index === activeIndex
        ? "active"
        : "upcoming";
  const isActive = index === activeIndex;

  return (
    <li className="min-w-0">
      <button
        type="button"
        onClick={() => onSelect(category.id)}
        aria-current={isActive ? "step" : undefined}
        className={
          "group flex min-h-12 w-full min-w-0 items-center gap-3 rounded-[3px] px-2 py-1.5 text-left backdrop-blur-none transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary " +
          (isActive
            ? "bg-background/85 text-foreground shadow-[0_5px_18px_-14px_rgba(20,19,15,0.22)] dark:bg-background/55"
            : "text-muted hover:bg-background/65 hover:text-foreground dark:hover:bg-background/30")
        }
      >
        <CapabilityProgressMarker
          index={index}
          status={status}
          prefersReduced={prefersReduced}
        />
        <span className="min-w-0 flex-1">
          <span
            className={
              "block truncate text-[12px] leading-[1.35] tracking-[-0.01em] " +
              (isActive ? "font-semibold text-foreground" : "font-medium")
            }
          >
            {category.label}
          </span>
          <span
            className={
              "mt-1 block font-mono text-[9px] uppercase leading-[1.4] tracking-[0.08em] " +
              (isActive ? "text-brand-primary" : "text-muted")
            }
          >
            {String(category.items.length).padStart(2, "0")} options
          </span>
        </span>
        <span
          aria-hidden="true"
          className={
            "mr-1 h-1.5 w-1.5 shrink-0 rounded-full transition-opacity " +
            (isActive ? "bg-brand-primary opacity-100" : "bg-muted/55 opacity-0")
          }
        />
      </button>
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
    <li className="relative min-h-3 w-9 flex-1" aria-hidden="true">
      <span className="absolute bottom-0 left-[25px] top-0 w-[2px] bg-border-strong/70" />
      <motion.span
        className="absolute bottom-0 left-[25px] top-0 w-[2px] origin-top rounded-full bg-brand-primary"
        style={{ scaleY: prefersReduced ? 1 : segmentProgress }}
      />
    </li>
  );
}

function CapabilityVisualPanel({
  activeIndex,
  activeCategory,
  prefersReduced,
  scrollProgress,
  onSelectCategory,
}) {
  const activeVisual = capabilityVisuals[activeCategory.id];

  return (
    <div className="sticky top-[104px]">
      <div className="relative isolate flex h-[clamp(360px,calc(100svh-132px),760px)] flex-col overflow-hidden rounded-[4px] border border-border-strong bg-surface shadow-[0_24px_56px_-38px_rgba(20,19,15,0.38)]">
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
                scale: active ? 1 : 1.035,
              }}
              transition={{
                opacity: {
                  duration: prefersReduced ? 0 : 0.62,
                  ease: revealEase,
                },
                scale: {
                  duration: prefersReduced ? 0 : 0.78,
                  ease: revealEase,
                },
              }}
              className="absolute inset-0 size-full object-cover"
            />
          );
        })}

        <div className="absolute inset-0 z-[3] bg-gradient-to-b from-transparent via-transparent to-background/20" />

        <div className="absolute left-4 top-4 z-10 sm:left-5 sm:top-5">
          <p className="inline-flex rounded-[3px] border border-border/65 bg-surface-raised/90 px-3 py-2 dark:bg-surface-raised/70 font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-brand-primary shadow-sm backdrop-blur-sm">
            {activeVisual.imageLabel}
          </p>
        </div>

        <div className="relative z-10 mt-auto border-t border-border/65 bg-surface-raised/90 px-4 py-4 backdrop-blur-md dark:bg-surface-raised/45 sm:px-5 sm:py-5">
          <div className="mb-3 flex items-center justify-between gap-3">
            <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-brand-primary">
              Project options
            </p>
            <p className="font-mono text-[9px] tabular-nums text-muted">
              {String(activeIndex + 1).padStart(2, "0")} / {String(areaCount).padStart(2, "0")}
            </p>
          </div>
          <nav aria-label="Choose a capability area">
            <ol className="m-0 flex min-h-[270px] list-none flex-col items-stretch justify-between gap-0 p-0">
              {categories.map((category, index) => (
                <Fragment key={category.id}>
                  <CapabilityProgressStep
                    category={category}
                    index={index}
                    activeIndex={activeIndex}
                    prefersReduced={prefersReduced}
                    onSelect={onSelectCategory}
                  />
                  {index < categories.length - 1 ? (
                    <CapabilityProgressSegment
                      index={index}
                      total={categories.length - 1}
                      scrollProgress={scrollProgress}
                      prefersReduced={prefersReduced}
                    />
                  ) : null}
                </Fragment>
              ))}
            </ol>
          </nav>
        </div>
      </div>
    </div>
  );
}

function CapabilityCategoryNav({ activeIndex, onSelectCategory }) {
  return (
    <nav
      aria-label="Capability areas"
      className="mb-4 flex gap-2 overflow-x-auto pb-2 lg:hidden"
    >
      {categories.map((category, index) => {
        const isActive = index === activeIndex;

        return (
          <button
            key={category.id}
            type="button"
            onClick={() => onSelectCategory(category.id)}
            aria-current={isActive ? "step" : undefined}
            className={
              "inline-flex min-h-10 shrink-0 items-center gap-2 rounded-[3px] border px-3 text-[11px] font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary " +
              (isActive
                ? "border-brand-primary/60 bg-brand-primary/10 text-brand-primary"
                : "border-border bg-surface-raised text-muted hover:border-border-strong hover:text-foreground")
            }
          >
            <span className="font-mono text-[9px] tabular-nums">
              {String(index + 1).padStart(2, "0")}
            </span>
            {category.label}
          </button>
        );
      })}
    </nav>
  );
}

function CapabilityCategory({ category, index, activeIndex, prefersReduced }) {
  const isActive = index === activeIndex;
  const visual = capabilityVisuals[category.id];

  return (
    <article
      id={"capability-" + category.id}
      data-capability-chapter={category.id}
      data-active={isActive ? "true" : "false"}
      aria-labelledby={"capability-" + category.id + "-heading"}
      className="min-w-0 scroll-mt-32 overflow-hidden rounded-[4px] border border-border-strong/85 bg-surface-raised shadow-[0_18px_44px_-38px_rgba(20,19,15,0.35)]"
    >
      <div className="relative h-[clamp(8rem,19vw,12rem)] overflow-hidden lg:hidden">
        <img
          src={visual.image}
          alt=""
          loading="lazy"
          decoding="async"
          className="size-full object-cover saturate-[0.78] contrast-[1.04]"
          style={{ objectPosition: visual.imagePosition }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(20,19,15,0.78),rgba(20,19,15,0.16)_85%),linear-gradient(0deg,rgba(20,19,15,0.48),transparent_68%)]" />
        <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
          <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-[#EBC45D]">
            {visual.imageLabel}
          </p>
        </div>
      </div>

      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{
          duration: prefersReduced ? 0 : 0.42,
          ease: revealEase,
        }}
        className="min-w-0 p-4 sm:p-5 md:p-6"
      >
        <header className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.15em] text-brand-primary">
              {category.label}
            </p>
            <span className="h-px w-5 bg-brand-primary/60" aria-hidden="true" />
            <span className="font-mono text-[9px] uppercase tracking-[0.11em] text-muted">
              {category.areaLabel}
            </span>
            <span className="ml-auto font-mono text-[9px] tabular-nums text-muted">
              {String(category.items.length).padStart(2, "0")} options
            </span>
          </div>

          <h4
            id={"capability-" + category.id + "-heading"}
            className="mt-3 text-[clamp(1.3rem,2vw,1.75rem)] font-semibold leading-[1.14] tracking-[-0.04em] text-foreground"
          >
            {category.heading}
          </h4>
          <p className="mt-2.5 max-w-[680px] text-[12px] leading-[1.8] text-muted sm:text-[13px]">
            {category.summary}
          </p>
        </header>

        <div className="mt-4 border-l-2 border-brand-primary/65 bg-surface px-3.5 py-3 sm:px-4">
          <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-brand-primary">
            Choosing this area
          </p>
          <p className="mt-1.5 text-[12px] leading-[1.75] text-foreground/85">
            {category.guidance}
          </p>
        </div>

        <ul className="mt-4 divide-y divide-border/80 border-y border-border/80">
          {category.items.map((item, itemIndex) => (
            <CapabilityItem key={item.name} item={item} index={itemIndex} />
          ))}
        </ul>

        <div className="mt-4 grid gap-2 sm:grid-cols-[minmax(120px,0.34fr)_minmax(0,1fr)] sm:items-start">
          <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-brand-primary">
            Generated result
          </p>
          <p className="text-[11px] leading-[1.75] text-muted sm:text-[12px]">
            {category.result}
          </p>
        </div>
      </motion.div>
    </article>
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

  const scrollToCategory = (categoryId) => {
    const target = document.getElementById("capability-" + categoryId);

    target?.scrollIntoView({
      behavior: prefersReduced ? "auto" : "smooth",
      block: "start",
    });
  };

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
            Math.abs(a.center - readingLine) - Math.abs(b.center - readingLine),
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
  const activeCategory = categories[activeIndex];

  return (
    <section
      aria-labelledby="capabilities-heading"
      className="relative isolate bg-background py-14 sm:py-16 md:py-20 lg:py-24"
    >
      <Container>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-end lg:gap-14">
          <div className="min-w-0">
            <motion.div
              initial={prefersReduced ? "visible" : "hidden"}
              whileInView="visible"
              viewport={{ once: true, amount: 0.45 }}
              className="mb-4"
            >
              <SectionEyebrow
                icon={SlidersHorizontal}
                label="What shapes the output"
                tone="accent"
                variants={{
                  hidden: { opacity: 0, y: 7 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.36, ease: revealEase },
                  },
                }}
              />
            </motion.div>
            <h2
              id="capabilities-heading"
              className="max-w-[740px] text-section-heading font-semibold leading-[1.08] tracking-[-0.05em] text-foreground"
            >
              Your choices shape the project you generate.
            </h2>
          </div>
          <p className="max-w-[590px] text-[13px] leading-[1.85] text-muted sm:text-[14px] lg:justify-self-end">
            Choose a foundation, add the tools your application needs, and see
            exactly how each selection changes dependencies, configuration,
            providers and source files.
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
                Selection outcomes
              </p>
              <h3
                id="output-consequences-heading"
                className="mt-3 max-w-[370px] text-[clamp(1.35rem,2vw,1.7rem)] font-semibold leading-[1.15] tracking-[-0.035em] text-foreground"
              >
                See what each decision changes.
              </h3>
              <p className="mt-2.5 max-w-[430px] text-[12px] leading-[1.8] text-muted sm:text-[13px]">
                A selected tool changes more than the dependency list. It can
                add provider wiring, configuration and source files; options
                you leave out stay out of the generated project.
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
              <motion.div
                initial={prefersReduced ? "visible" : "hidden"}
                whileInView="visible"
                viewport={{ once: true, amount: 0.45 }}
                className="mb-3"
              >
                <SectionEyebrow
                  icon={Blocks}
                  label="Capabilities"
                  tone="accent"
                  variants={{
                    hidden: { opacity: 0, y: 7 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.36, ease: revealEase },
                    },
                  }}
                />
              </motion.div>
              <h3
                id="capability-library-heading"
                className="max-w-[760px] text-[clamp(1.65rem,2.8vw,2.3rem)] font-semibold leading-[1.1] tracking-[-0.042em] text-foreground"
              >
                Choose the tools your project actually needs.
              </h3>
              <p className="mt-3 max-w-[720px] text-[12px] leading-[1.8] text-muted sm:text-[13px]">
                Start with the codebase foundation, then add state, interface
                behavior, form handling and UI tools as your application calls
                for them. Every option has a defined place in the generated
                project.
              </p>
            </div>

            <CapabilityLibraryStats
              areaCount={areaCount}
              capabilityCount={capabilityCount}
              prefersReduced={Boolean(prefersReduced)}
            />
          </header>

          <div className="mt-7 min-w-0 sm:mt-8">
            <CapabilityCategoryNav
              activeIndex={activeIndex}
              onSelectCategory={scrollToCategory}
            />

            <div className="grid min-w-0 gap-5 lg:grid-cols-[minmax(280px,0.88fr)_minmax(0,1.12fr)] lg:items-start lg:gap-7 xl:gap-9">
              <aside
                className="relative hidden min-w-0 self-stretch lg:block"
                aria-label="Capability progress and visual overview"
              >
                <CapabilityVisualPanel
                  activeIndex={activeIndex}
                  activeCategory={activeCategory}
                  prefersReduced={prefersReduced}
                  scrollProgress={capabilityProgress}
                  onSelectCategory={scrollToCategory}
                />
              </aside>

              <div
                className="flex min-w-0 flex-col gap-5 sm:gap-6"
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
              Only the selected capabilities are added. Dependencies,
              providers and source files follow the project foundation, and
              conditional integrations are included only when their requirements
              are met.
            </p>
            <a
              href="#explore-wizard"
              className="inline-flex min-h-9 shrink-0 items-center gap-2 text-[11px] font-semibold text-brand-primary transition-colors duration-200 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-4 focus-visible:ring-offset-background"
            >
              Configure your project
              <span aria-hidden="true">↗</span>
            </a>
          </footer>
        </section>
      </Container>
    </section>
  );
}
