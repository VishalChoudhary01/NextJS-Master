"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/common/container";
import { ShadcnHeader } from "./shadcn-header";
import { ShadcnBentoCard } from "./shadcn-bento-card";
import { sharedDependencies, sharedFiles } from "./shadcn.data";
import {
  cardReveal,
  eyebrowReveal,
  headingReveal,
  listItemReveal,
  paragraphReveal,
  sectionStagger,
  shortListStagger,
} from "@/lib/motion";

const tileStagger = shortListStagger;
const tileReveal = cardReveal;
const cardParts = paragraphReveal;

function TileHeading({ number, title, description, source }) {
  return (
    <motion.div variants={sectionStagger} className="min-w-0">
      <motion.div variants={eyebrowReveal} className="flex min-w-0 items-baseline justify-between gap-3">
        <motion.h3 variants={headingReveal} className="text-[12px] font-semibold tracking-[-0.01em] text-foreground">{title}</motion.h3>
        <span className="shrink-0 font-mono text-[8px] tabular-nums tracking-[0.08em] text-brand-primary/80">0{number}</span>
      </motion.div>
      <motion.p variants={paragraphReveal} className="mt-1.5 max-w-[34rem] text-[10px] leading-[1.65] text-muted">{description}</motion.p>
      <motion.code variants={paragraphReveal} className="mt-2 block break-all font-mono text-[8px] leading-[1.55] text-muted/85">{source}</motion.code>
    </motion.div>
  );
}

function ButtonSpecimen({ prefersReduced }) {
  return (
    <motion.button
      type="button"
      aria-label="Button primitive preview"
      whileHover={prefersReduced ? undefined : { x: 2 }}
      whileFocus={prefersReduced ? undefined : { x: 2 }}
      initial={prefersReduced ? { scale: 1 } : { scale: 1 }}
      whileInView={prefersReduced ? undefined : { scale: [1, 0.975, 1] }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ scale: { duration: 0.42, delay: 0.12, ease: [0.22, 1, 0.36, 1] }, x: { duration: 0.2 } }}
      className="min-w-[min(100%,11rem)] shadow-[0_6px_18px_-14px_color-mix(in_srgb,var(--brand-primary)_65%,transparent)] transition-[box-shadow,filter] duration-200 hover:brightness-[1.035] hover:shadow-[0_8px_22px_-14px_color-mix(in_srgb,var(--brand-primary)_72%,transparent)] inline-flex min-h-10 items-center justify-between gap-5 border border-brand-primary bg-brand-primary px-3.5 text-left text-[10px] font-semibold text-brand-primary-foreground outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface-raised"
    >
      <span>Primary action</span>
      <span aria-hidden="true" className="text-[14px] leading-none">→</span>
    </motion.button>
  );
}

function CardSpecimen({ prefersReduced }) {
  return (
    <motion.div
      initial={prefersReduced ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.35 }}
      variants={tileStagger}
      className="w-full min-w-0 overflow-hidden rounded-[3px] border border-border bg-surface shadow-[0_12px_28px_-26px_rgba(20,19,15,0.55)] dark:shadow-[0_16px_30px_-24px_rgba(0,0,0,0.72)]"
    >
      <motion.div variants={cardParts} className="flex items-center justify-between gap-3 border-b border-border px-3.5 py-2.5">
        <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-brand-primary">Workspace</span>
        <span className="font-mono text-[8px] text-muted">OVERVIEW / 01</span>
      </motion.div>
      <motion.div variants={cardParts} className="px-3.5 py-3.5">
        <motion.h4 variants={headingReveal} className="text-[13px] font-semibold tracking-[-0.025em] text-foreground">Project overview</motion.h4>
        <motion.p variants={paragraphReveal} className="mt-1.5 max-w-[26rem] text-[10px] leading-[1.7] text-muted">A composed surface built from distinct header, title and content primitives.</motion.p>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <div className="border border-border bg-surface px-2.5 py-2">
            <span className="block font-mono text-[8px] text-muted">COMPONENTS</span>
            <span className="mt-1 block text-[12px] font-semibold tabular-nums text-foreground">06</span>
          </div>
          <div className="border border-border bg-surface px-2.5 py-2">
            <span className="block font-mono text-[8px] text-muted">COMPOSITION</span>
            <span className="mt-1 block text-[12px] font-semibold text-foreground">Reusable</span>
          </div>
        </div>
      </motion.div>
      <motion.div variants={cardParts} className="border-t border-border px-3.5 py-2.5 text-[9px] text-muted">Card · CardHeader · CardTitle · CardContent</motion.div>
    </motion.div>
  );
}

function InputSpecimen({ prefersReduced }) {
  return (
    <div className="flex w-full flex-col justify-center">
      <label htmlFor="shadcn-preview-project" className="mb-2 text-[10px] font-medium text-foreground">Project name</label>
      <div className="isolate relative">
        <input
          id="shadcn-preview-project"
          readOnly
          value="northstar-app"
          className="h-10 w-full border border-border bg-surface px-3 text-[10px] text-foreground outline-none transition-colors focus-visible:border-brand-primary focus-visible:ring-2 focus-visible:ring-brand-primary/15"
        />
        <motion.span
          aria-hidden="true"
          initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.75, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute inset-x-px bottom-px z-[1] h-px origin-left bg-brand-primary shadow-[0_0_8px_color-mix(in_srgb,var(--brand-primary)_25%,transparent)]"
        />
      </div>
      <p className="mt-2 text-[9px] leading-[1.55] text-muted">Native input · focus the field to inspect its focus ring.</p>
    </div>
  );
}

function SeparatorSpecimen({ prefersReduced }) {
  return (
    <div className="flex w-full flex-col justify-center">
      <div className="flex items-center justify-between gap-4 py-2.5">
        <span className="text-[10px] font-medium text-foreground">General settings</span>
        <span className="font-mono text-[8px] text-muted">01</span>
      </div>
      <motion.div
        aria-hidden="true"
        initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.78, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
        className="h-px w-full origin-center bg-border"
      />
      <div className="flex items-center justify-between gap-4 py-2.5">
        <span className="text-[10px] font-medium text-foreground">Notifications</span>
        <span className="font-mono text-[8px] text-muted">02</span>
      </div>
      <motion.div
        aria-hidden="true"
        initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.78, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="h-px w-full origin-center bg-border"
      />
      <div className="flex items-center justify-between gap-4 py-2.5">
        <span className="text-[10px] font-medium text-foreground">Privacy</span>
        <span className="font-mono text-[8px] text-muted">03</span>
      </div>
    </div>
  );
}

function LabelSpecimen({ prefersReduced }) {
  return (
    <motion.div
      initial={prefersReduced ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.45 }}
      variants={tileStagger}
      className="flex w-full flex-col justify-center"
    >
      <motion.label variants={cardParts} htmlFor="shadcn-preview-account" className="mb-2 text-[10px] font-medium text-foreground">Account email</motion.label>
      <motion.input
        variants={cardParts}
        id="shadcn-preview-account"
        readOnly
        value="you@example.com"
        className="h-10 w-full border border-border bg-surface px-3 text-[10px] text-muted outline-none"
      />
      <motion.p variants={cardParts} className="mt-2 text-[9px] leading-[1.55] text-muted">A semantic label connected to its control.</motion.p>
    </motion.div>
  );
}

function SkeletonShimmer({ prefersReduced, delay }) {
  if (prefersReduced) return null;

  return (
    <motion.span
      aria-hidden="true"
      initial={{ x: "-130%" }}
      whileInView={{ x: "230%" }}
      viewport={{ once: false, amount: 0.25 }}
      transition={{
        duration: 1.15,
        delay,
        ease: "linear",
        repeat: Infinity,
        repeatDelay: 0.42,
      }}
      className="pointer-events-none absolute inset-y-0 left-0 block w-[44%] bg-[linear-gradient(90deg,transparent,color-mix(in_srgb,var(--brand-primary)_24%,var(--surface-raised)),transparent)]"
    />
  );
}

function SkeletonSpecimen({ prefersReduced }) {
  return (
    <div className="flex min-w-0 flex-col justify-center gap-3.5">
      <div className="flex items-center gap-3">
        <div className="relative size-9 shrink-0 overflow-hidden border border-border bg-border/70">
          <SkeletonShimmer prefersReduced={prefersReduced} delay={0.02} />
        </div>
        <div className="min-w-0 flex-1 space-y-2">
          <div className="relative h-2 w-2/5 overflow-hidden bg-border">
            <SkeletonShimmer prefersReduced={prefersReduced} delay={0.16} />
          </div>
          <div className="relative h-2 w-3/5 overflow-hidden bg-border/75">
            <SkeletonShimmer prefersReduced={prefersReduced} delay={0.3} />
          </div>
        </div>
      </div>
      <div className="relative h-[3.25rem] w-full overflow-hidden bg-border/65">
        <SkeletonShimmer prefersReduced={prefersReduced} delay={0.44} />
      </div>
      <p className="text-[9px] text-muted">Placeholder geometry · no request is running.</p>
    </div>
  );
}

function SharedSetupFooter() {
  return (
    <footer className="w-full">
      <div className="grid gap-5 border-b border-border/80 px-4 py-4 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] sm:px-5">
        <div>
          <p className="font-mono text-[8px] font-semibold uppercase tracking-[0.14em] text-brand-primary">Shared setup</p>
          <p className="mt-1.5 text-[10px] leading-[1.65] text-muted">The base configuration is written once, then reused by the selected components.</p>
        </div>
        <div className="flex flex-wrap content-start gap-2">
          {sharedFiles.map((file) => (
            <span key={file.path} title={file.detail} className="border border-border bg-surface px-2.5 py-1.5 font-mono text-[8px] text-foreground/85">{file.path}</span>
          ))}
          {sharedDependencies.map((dependency) => (
            <span key={dependency} className="border border-brand-primary/25 bg-brand-primary/[0.045] px-2.5 py-1.5 font-mono text-[8px] text-brand-primary">{dependency}</span>
          ))}
        </div>
      </div>
      <div className="grid gap-3 px-4 py-4 sm:grid-cols-2 sm:px-5">
        <div className="min-w-0">
          <p className="text-[9px] font-semibold text-foreground">Button · when selected</p>
          <code className="mt-1 block break-words font-mono text-[8px] leading-[1.6] text-muted">class-variance-authority · @radix-ui/react-slot</code>
        </div>
        <div className="min-w-0">
          <p className="text-[9px] font-semibold text-foreground">Separator · when selected</p>
          <code className="mt-1 block break-words font-mono text-[8px] leading-[1.6] text-muted">@radix-ui/react-separator</code>
        </div>
        <p className="text-[9px] leading-[1.6] text-muted sm:col-span-2">Card, Input, Label and Skeleton add no component-specific package. Generated source extensions follow the JavaScript or TypeScript choice.</p>
      </div>
    </footer>
  );
}

export function ShadcnSection() {
  const prefersReduced = Boolean(useReducedMotion());
  const bentoRef = useRef(null);
  const bentoInView = useInView(bentoRef, { amount: 0.12 });
  const [activeShineIndex, setActiveShineIndex] = useState(0);

  useEffect(() => {
    if (!bentoInView || prefersReduced) return undefined;

    const sequence = window.setInterval(() => {
      setActiveShineIndex((current) => (current + 1) % 6);
    }, 1550);

    return () => window.clearInterval(sequence);
  }, [bentoInView, prefersReduced]);

  return (
    <section aria-labelledby="shadcn-heading" className="relative isolate overflow-hidden bg-surface py-14 sm:py-16 lg:py-20">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1632494425431-e8b9bc198390?w=1600&auto=format&fit=crop&q=75&ixlib=rb-4.1.0')] bg-cover bg-center opacity-[0.085] grayscale sepia-[0.16] contrast-[0.9] dark:opacity-[0.065] dark:brightness-[0.72] dark:mix-blend-screen" />
        <div className="absolute inset-0 bg-[url('/brand/artwork/shadcn-bento-texture.svg')] bg-cover bg-center opacity-[0.075] mix-blend-multiply dark:opacity-[0.055] dark:mix-blend-screen" />
      </div>
      <Container className="relative z-10">
        <ShadcnHeader prefersReduced={prefersReduced} />

        <motion.div
          initial={prefersReduced ? false : "hidden"}
          whileInView={prefersReduced ? undefined : "visible"}
          viewport={{ once: true, amount: 0.45 }}
          variants={shortListStagger}
          className="mb-5 flex min-w-0 flex-wrap items-center gap-x-3 gap-y-2 sm:mb-6"
        >
          <motion.span variants={listItemReveal} className="border border-brand-primary/35 bg-brand-primary/[0.055] px-2.5 py-1.5 font-mono text-[8px] font-semibold uppercase tracking-[0.09em] text-brand-primary">Tailwind CSS v4 only</motion.span>
          <motion.span variants={listItemReveal} className="text-[9px] text-muted">Optional at setup</motion.span>
          <motion.span variants={listItemReveal} aria-hidden="true" className="hidden h-3 w-px bg-border sm:block" />
          <motion.span variants={listItemReveal} className="text-[9px] text-muted">Button + Card selected by default</motion.span>
          <motion.span variants={listItemReveal} aria-hidden="true" className="hidden h-3 w-px bg-border sm:block" />
          <motion.span variants={listItemReveal} className="font-mono text-[9px] tabular-nums text-foreground">06 supported primitives</motion.span>
        </motion.div>

        <motion.div
          ref={bentoRef}
          variants={tileStagger}
          initial={prefersReduced ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          className="grid min-w-0 grid-cols-1 auto-rows-[minmax(154px,auto)] gap-2.5 md:grid-cols-2 md:auto-rows-[minmax(176px,auto)] md:gap-3 lg:grid-cols-4 lg:auto-rows-[minmax(166px,auto)] lg:gap-3.5"
        >
          <motion.article variants={tileReveal} data-tile="card" className="relative min-w-0 md:col-span-2 lg:col-start-1 lg:row-start-1 lg:row-span-2">
            <ShadcnBentoCard activeShine={bentoInView && activeShineIndex === 0} prefersReduced={prefersReduced} className="min-h-[154px] p-4 md:min-h-[176px] lg:min-h-[166px] lg:p-[clamp(0.9rem,1.45vw,1.25rem)] md:min-h-[252px] lg:min-h-0">
            <TileHeading number="1" title="Card" description="A composed surface with reusable structure, not a one-off panel." source="src/components/ui/card.tsx / card.js" />
            <div className="flex min-w-0 flex-1 items-end pt-4">
              <CardSpecimen prefersReduced={prefersReduced} />
            </div>
            </ShadcnBentoCard>
          </motion.article>

          <motion.article variants={tileReveal} data-tile="button" className="relative min-w-0 md:col-start-1 lg:col-start-3 lg:row-start-1">
            <ShadcnBentoCard activeShine={bentoInView && activeShineIndex === 1} prefersReduced={prefersReduced} className="min-h-[154px] p-4 md:min-h-[176px] lg:min-h-[166px] lg:p-[clamp(0.9rem,1.45vw,1.25rem)]">
            <TileHeading number="2" title="Button" description="Clear hierarchy across primary and secondary actions." source="src/components/ui/button.tsx / button.js" />
            <div className="mt-auto flex min-h-[68px] items-end">
              <ButtonSpecimen prefersReduced={prefersReduced} />
            </div>
            </ShadcnBentoCard>
          </motion.article>

          <motion.article variants={tileReveal} data-tile="input" className="relative min-w-0 md:col-start-2 lg:col-start-4 lg:row-start-1">
            <ShadcnBentoCard activeShine={bentoInView && activeShineIndex === 2} prefersReduced={prefersReduced} className="min-h-[154px] p-4 md:min-h-[176px] lg:min-h-[166px] lg:p-[clamp(0.9rem,1.45vw,1.25rem)]">
            <TileHeading number="3" title="Input" description="A familiar field with a considered focus treatment." source="src/components/ui/input.tsx / input.js" />
            <div className="mt-auto pt-4">
              <InputSpecimen prefersReduced={prefersReduced} />
            </div>
            </ShadcnBentoCard>
          </motion.article>

          <motion.article variants={tileReveal} data-tile="separator" className="relative min-w-0 md:col-start-2 lg:col-start-3 lg:row-start-2 lg:col-span-2">
            <ShadcnBentoCard activeShine={bentoInView && activeShineIndex === 3} prefersReduced={prefersReduced} className="min-h-[154px] p-4 md:min-h-[176px] lg:min-h-[166px] lg:p-[clamp(0.9rem,1.45vw,1.25rem)]">
            <TileHeading number="4" title="Separator" description="A quiet structural divider for related content." source="src/components/ui/separator.tsx / separator.js" />
            <div className="mt-auto pt-3">
              <SeparatorSpecimen prefersReduced={prefersReduced} />
            </div>
            </ShadcnBentoCard>
          </motion.article>

          <motion.article variants={tileReveal} data-tile="label" className="relative min-w-0 md:col-start-1 lg:col-start-1 lg:row-start-3">
            <ShadcnBentoCard activeShine={bentoInView && activeShineIndex === 4} prefersReduced={prefersReduced} className="min-h-[154px] p-4 md:min-h-[176px] lg:min-h-[166px] lg:p-[clamp(0.9rem,1.45vw,1.25rem)]">
            <TileHeading number="5" title="Label" description="Accessible form naming, visibly connected to its control." source="src/components/ui/label.tsx / label.js" />
            <div className="mt-auto pt-3">
              <LabelSpecimen prefersReduced={prefersReduced} />
            </div>
            </ShadcnBentoCard>
          </motion.article>

          <motion.article variants={tileReveal} data-tile="skeleton" className="relative min-w-0 md:col-span-2 lg:col-start-2 lg:row-start-3 lg:col-span-3">
            <ShadcnBentoCard activeShine={bentoInView && activeShineIndex === 5} prefersReduced={prefersReduced} className="min-h-[154px] p-4 md:min-h-[176px] lg:min-h-[166px] lg:p-[clamp(0.9rem,1.45vw,1.25rem)]">
            <TileHeading number="6" title="Skeleton" description="Loading geometry that gives a layout shape before data arrives." source="src/components/ui/skeleton.tsx / skeleton.js" />
            <div className="mt-auto pt-4">
              <SkeletonSpecimen prefersReduced={prefersReduced} />
            </div>
            </ShadcnBentoCard>
          </motion.article>
        </motion.div>

        <motion.div
          initial={prefersReduced ? false : "hidden"}
          whileInView={prefersReduced ? undefined : "visible"}
          viewport={{ once: true, amount: 0.2 }}
          variants={cardReveal}
          className="mt-4 overflow-hidden rounded-[4px] border border-border bg-surface-raised shadow-[0_16px_40px_-38px_rgba(20,19,15,0.4)] dark:shadow-[0_22px_48px_-38px_rgba(0,0,0,0.68)]"
        >
          <SharedSetupFooter />
        </motion.div>
      </Container>
    </section>
  );
}
