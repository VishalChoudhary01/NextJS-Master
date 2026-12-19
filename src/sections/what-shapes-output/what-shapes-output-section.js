"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Blocks, SlidersHorizontal } from "lucide-react";
import { Container } from "@/components/common/container";
import { SectionEyebrow } from "@/components/shared/section-eyebrow";
import { categories } from "@/sections/capabilities/capabilities.data";
import {
  cardReveal,
  eyebrowReveal,
  headingReveal,
  listItemReveal,
  paragraphReveal,
  sceneReveal,
  sectionStagger,
  shortListStagger,
} from "@/lib/motion";

const capabilityCount = categories.reduce(
  (total, category) => total + category.items.length,
  0,
);

const areaCount = categories.length;

const capabilityVisuals = {
  build: {
    image:
      "/images/capabilites/build.png",
    imagePositionClass: "object-[center_48%]",
    imageLabel: "PROJECT FOUNDATION",
  },
  state: {
    image:
      "/images/capabilites/states.png",
    imagePositionClass: "object-[center_52%]",
    imageLabel: "STATE & DATA",
  },
  experience: {
    image:
      "/images/capabilites/experience.png",
    imagePositionClass: "object-center",
    imageLabel: "INTERFACE EXPERIENCE",
  },
  forms: {
    image:
      "/images/capabilites/form.png",
    imagePositionClass: "object-[center_48%]",
    imageLabel: "FORMS & VALIDATION",
  },
  ui: {
    image:
      "/images/capabilites/ui.png",
    imagePositionClass: "object-center",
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
    <motion.li variants={listItemReveal} className="min-w-0 py-4 sm:py-[18px]">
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
    </motion.li>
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
  const panelRef = useRef(null);
  const panelIsInView = useInView(panelRef, { amount: 0.2 });
  const reduceMotion = Boolean(prefersReduced);

  return (
    <div className="sticky top-[104px]">
      <motion.div
        ref={panelRef}
        initial={reduceMotion ? false : "hidden"}
        whileInView={reduceMotion ? undefined : "visible"}
        viewport={{ once: true, amount: 0.2 }}
        variants={sceneReveal}
        className="relative isolate overflow-hidden rounded-[5px] bg-border-strong/85 p-px shadow-[0_24px_56px_-38px_rgba(20,19,15,0.38)]"
      >
        {!reduceMotion ? (
          <motion.div
            aria-hidden="true"
            initial={{ left: "50%", top: "0%" }}
            animate={
              panelIsInView
                ? {
                    left: ["50%", "100%", "100%", "100%", "50%", "0%", "0%", "0%", "50%"],
                    top: ["0%", "0%", "50%", "100%", "100%", "100%", "50%", "0%", "0%"],
                  }
                : { left: "50%", top: "0%" }
            }
            transition={
              panelIsInView
                ? {
                    duration: 12,
                    ease: [0.37, 0, 0.63, 1],
                    repeat: Infinity,
                  }
                : { duration: 0.2, ease: revealEase }
            }
            className="pointer-events-none absolute left-1/2 top-0 z-0 size-[220px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(235,196,93,0.98)_0%,rgba(195,154,67,0.55)_27%,rgba(195,154,67,0.14)_54%,transparent_72%)] opacity-90"
          />
        ) : null}

        <div className="relative z-10 flex h-[clamp(360px,calc(100svh-132px),760px)] flex-col overflow-hidden rounded-[4px] bg-surface">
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
                className={"absolute inset-0 size-full object-cover " + visual.imagePositionClass + (active ? " z-[2]" : " z-[1]")}
              />
            );
          })}

          <div className="absolute inset-0 z-[3] bg-gradient-to-b from-transparent via-transparent to-background/20" />

          <div className="absolute left-4 top-4 z-10 sm:left-5 sm:top-5">
            <p className="inline-flex rounded-[3px] border border-border/65 bg-surface-raised/90 px-3 py-2 font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-brand-primary shadow-sm backdrop-blur-sm dark:bg-surface-raised/70">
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
      </motion.div>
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
      data-capability-section={category.id}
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
          className={"size-full object-cover saturate-[0.78] contrast-[1.04] " + visual.imagePositionClass}
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(20,19,15,0.78),rgba(20,19,15,0.16)_85%),linear-gradient(0deg,rgba(20,19,15,0.48),transparent_68%)]" />
        <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
          <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-[#EBC45D]">
            {visual.imageLabel}
          </p>
        </div>
      </div>

      <motion.div
        initial={prefersReduced ? false : "hidden"}
        whileInView={prefersReduced ? undefined : "visible"}
        viewport={{ once: true, amount: 0.1 }}
        variants={cardReveal}
        className="min-w-0 p-4 sm:p-5 md:p-6"
      >
        <motion.header variants={sectionStagger} className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <motion.p variants={eyebrowReveal} className="font-mono text-[9px] font-semibold uppercase tracking-[0.15em] text-brand-primary">
              {category.label}
            </motion.p>
            <span className="h-px w-5 bg-brand-primary/60" aria-hidden="true" />
            <span className="font-mono text-[9px] uppercase tracking-[0.11em] text-muted">
              {category.areaLabel}
            </span>
            <span className="ml-auto font-mono text-[9px] tabular-nums text-muted">
              {String(category.items.length).padStart(2, "0")} options
            </span>
          </div>

          <motion.h4
            id={"capability-" + category.id + "-heading"}
            variants={headingReveal}
            className="mt-3 text-[clamp(1.3rem,2vw,1.75rem)] font-semibold leading-[1.14] tracking-[-0.04em] text-foreground"
          >
            {category.heading}
          </motion.h4>
          <motion.p variants={paragraphReveal} className="mt-2.5 max-w-[680px] text-[12px] leading-[1.8] text-muted sm:text-[13px]">
            {category.summary}
          </motion.p>
        </motion.header>

        <motion.div variants={listItemReveal} className="mt-4 border-l-2 border-brand-primary/65 bg-surface px-3.5 py-3 sm:px-4">
          <motion.p variants={eyebrowReveal} className="font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-brand-primary">
            What this adds
          </motion.p>
          <motion.p variants={paragraphReveal} className="mt-1.5 text-[12px] leading-[1.75] text-foreground/85">
            {category.guidance}
          </motion.p>
        </motion.div>

        <motion.ul
          initial={prefersReduced ? false : "hidden"}
          whileInView={prefersReduced ? undefined : "visible"}
          viewport={{ once: true, amount: 0.12 }}
          variants={shortListStagger}
          className="mt-4 divide-y divide-border/80 border-y border-border/80"
        >
          {category.items.map((item, itemIndex) => (
            <CapabilityItem key={item.name} item={item} index={itemIndex} />
          ))}
        </motion.ul>

        <motion.div variants={paragraphReveal} className="mt-4 grid gap-2 sm:grid-cols-[minmax(120px,0.34fr)_minmax(0,1fr)] sm:items-start">
          <motion.p variants={eyebrowReveal} className="font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-brand-primary">
            Included in your app
          </motion.p>
          <motion.p variants={paragraphReveal} className="text-[11px] leading-[1.75] text-muted sm:text-[12px]">
            {category.result}
          </motion.p>
        </motion.div>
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

    const capabilitySections = Array.from(
      content.querySelectorAll("[data-capability-section]"),
    );

    if (!capabilitySections.length) return undefined;

    const updateActiveSection = () => {
      const readingLine = window.innerHeight * 0.48;
      const current = capabilitySections
        .map((section) => {
          const rect = section.getBoundingClientRect();

          return {
            id: section.dataset.capabilitySection,
            center: rect.top + rect.height / 2,
            visible:
              rect.bottom > readingLine * 0.55 &&
              rect.top < readingLine * 1.45,
          };
        })
        .filter((section) => section.visible)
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

    const observer = new IntersectionObserver(updateActiveSection, {
      root: null,
      rootMargin: "-28% 0px -32% 0px",
      threshold: [0, 0.08, 0.2, 0.4],
    });

    capabilitySections.forEach((section) => observer.observe(section));
    updateActiveSection();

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
        <motion.div
          variants={sectionStagger}
          initial={prefersReduced ? false : "hidden"}
          whileInView={prefersReduced ? undefined : "visible"}
          viewport={{ once: true, amount: 0.35 }}
          className="grid gap-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-end lg:gap-14"
        >
          <div className="min-w-0">
            <div className="mb-4">
              <SectionEyebrow
                icon={SlidersHorizontal}
                label="Configure your project"
                tone="accent"
                variants={eyebrowReveal}
              />
            </div>
            <motion.h2
              id="capabilities-heading"
              variants={headingReveal}
              className="max-w-[740px] text-section-heading font-semibold leading-[1.08] tracking-[-0.05em] text-foreground"
            >
              Choose what goes into your Next.js project.
            </motion.h2>
          </div>
          <motion.p variants={paragraphReveal} className="max-w-[590px] text-[13px] leading-[1.85] text-muted sm:text-[14px] lg:justify-self-end">
            Start with your project type, then add the language, styling and tools you
            need. Each selection has a clear effect on the generated codebase.
          </motion.p>
        </motion.div>

        <motion.div
          initial={prefersReduced ? false : "hidden"}
          whileInView={prefersReduced ? undefined : "visible"}
          viewport={{ once: true, amount: 0.18 }}
          variants={sceneReveal}
          className="mt-10 grid gap-6 border-y border-border-strong py-7 sm:py-8 lg:mt-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-center lg:gap-12"
        >
          <motion.div variants={sectionStagger} className="min-w-0">
            <motion.p variants={eyebrowReveal} className="font-mono text-[9px] font-semibold uppercase tracking-[0.15em] text-brand-primary">
              Built from your choices
            </motion.p>
            <motion.h3 variants={headingReveal} className="mt-3 max-w-[440px] text-[clamp(1.35rem,2vw,1.75rem)] font-semibold leading-[1.15] tracking-[-0.04em] text-foreground">
              Only the tools you choose become part of your app.
            </motion.h3>
            <motion.p variants={paragraphReveal} className="mt-3 max-w-[520px] text-[12px] leading-[1.8] text-muted sm:text-[13px]">
              NextJS Master connects each selection to the packages, providers,
              configuration and source files it needs. Leave an option out and
              its integration stays out of the generated project.
            </motion.p>
          </motion.div>

          <motion.div variants={shortListStagger} className="grid min-w-0 gap-x-6 sm:grid-cols-2">
            <motion.div variants={listItemReveal} className="border-t border-border/80 py-3 sm:py-4">
              <motion.p variants={eyebrowReveal} className="font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-brand-primary">
                Project structure
              </motion.p>
              <motion.p variants={paragraphReveal} className="mt-1.5 text-[12px] leading-[1.7] text-foreground/85">
                Routes, layouts and components matched to a landing page,
                website or dashboard.
              </motion.p>
            </motion.div>
            <motion.div variants={listItemReveal} className="border-t border-border/80 py-3 sm:py-4">
              <motion.p variants={eyebrowReveal} className="font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-brand-primary">
                Selected tools
              </motion.p>
              <motion.p variants={paragraphReveal} className="mt-1.5 text-[12px] leading-[1.7] text-foreground/85">
                Only the state, data, motion, theme and form integrations
                your project asks for.
              </motion.p>
            </motion.div>
            <motion.div variants={listItemReveal} className="border-t border-border/80 py-3 sm:py-4">
              <motion.p variants={eyebrowReveal} className="font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-brand-primary">
                UI components
              </motion.p>
              <motion.p variants={paragraphReveal} className="mt-1.5 text-[12px] leading-[1.7] text-foreground/85">
                Selected shadcn/ui components and the shared helpers and
                dependencies they require.
              </motion.p>
            </motion.div>
            <motion.div variants={listItemReveal} className="border-t border-border/80 py-3 sm:py-4">
              <motion.p variants={eyebrowReveal} className="font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-brand-primary">
                Ready to run
              </motion.p>
              <motion.p variants={paragraphReveal} className="mt-1.5 text-[12px] leading-[1.7] text-foreground/85">
                Generated files are inspected and the production build is
                checked before the project is handed over.
              </motion.p>
            </motion.div>
          </motion.div>
        </motion.div>

        <section
          aria-labelledby="capability-library-heading"
          className="mt-14 min-w-0 sm:mt-16"
        >
          <motion.header
            variants={sectionStagger}
            initial={prefersReduced ? false : "hidden"}
            whileInView={prefersReduced ? undefined : "visible"}
            viewport={{ once: true, amount: 0.28 }}
            className="grid min-w-0 gap-5 border-b border-border-strong pb-6 sm:pb-7 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-10"
          >
            <div className="min-w-0">
              <motion.div
                variants={eyebrowReveal}
                className="mb-3"
              >
                <SectionEyebrow
                  icon={Blocks}
                  label="Capabilities"
                  tone="accent"
                  variants={{
                    hidden: { opacity: 0, x: -8, y: 3 },
                    visible: {
                      opacity: 1,
                      x: 0,
                      y: 0,
                      transition: { duration: 0.36, ease: revealEase },
                    },
                  }}
                />
              </motion.div>
              <motion.h3
                id="capability-library-heading"
                variants={headingReveal}
                className="max-w-[760px] text-[clamp(1.65rem,2.8vw,2.3rem)] font-semibold leading-[1.1] tracking-[-0.042em] text-foreground"
              >
                Choose the tools your project actually needs.
              </motion.h3>
              <motion.p variants={paragraphReveal} className="mt-3 max-w-[720px] text-[12px] leading-[1.8] text-muted sm:text-[13px]">
                Start with the codebase foundation, then add state, interface
                behavior, form handling and UI tools as your application calls
                for them. Every option has a defined place in the generated
                project.
              </motion.p>
            </div>

            <CapabilityLibraryStats
              areaCount={areaCount}
              capabilityCount={capabilityCount}
              prefersReduced={Boolean(prefersReduced)}
            />
          </motion.header>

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

          <motion.footer
            initial={prefersReduced ? false : "hidden"}
            whileInView={prefersReduced ? undefined : "visible"}
            viewport={{ once: true, amount: 0.3 }}
            variants={cardReveal}
            className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-border-strong pt-5 sm:flex-row sm:items-center"
          >
            <motion.p variants={paragraphReveal} className="max-w-[760px] text-[11px] leading-[1.75] text-muted sm:text-[12px]">
              Only the selected capabilities are added. Dependencies,
              providers and source files follow the project foundation, and
              conditional integrations are included only when their requirements
              are met.
            </motion.p>
            <motion.a
              variants={paragraphReveal}
              href="#explore-wizard"
              className="inline-flex min-h-9 shrink-0 items-center gap-2 text-[11px] font-semibold text-brand-primary transition-colors duration-200 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-4 focus-visible:ring-offset-background"
            >
              Configure your project
              <span aria-hidden="true">↗</span>
            </motion.a>
          </motion.footer>
        </section>
      </Container>
    </section>
  );
}
