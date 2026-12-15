"use client";

import { motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/common/container";
import { ShadcnHeader } from "./shadcn-header";
import { primitives, sharedDependencies, sharedFiles } from "./shadcn.data";

const tileStagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.065, delayChildren: 0.035 } },
};

const tileReveal = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.44, ease: [0.22, 1, 0.36, 1] },
  },
};

const cardParts = {
  hidden: { opacity: 0, y: 9 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.36, ease: [0.22, 1, 0.36, 1] },
  },
};

function TileHeading({ number, title, description, source }) {
  return (
    <div className="shadcn-bento__heading">
      <div className="flex min-w-0 items-baseline justify-between gap-3">
        <h3 className="text-[12px] font-semibold tracking-[-0.01em] text-foreground">{title}</h3>
        <span className="shrink-0 font-mono text-[8px] tabular-nums tracking-[0.08em] text-brand-primary/80">0{number}</span>
      </div>
      <p className="mt-1.5 max-w-[34rem] text-[10px] leading-[1.65] text-muted">{description}</p>
      <code className="mt-2 block break-all font-mono text-[8px] leading-[1.55] text-muted/85">{source}</code>
    </div>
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
      className="shadcn-bento__primary-action inline-flex min-h-10 items-center justify-between gap-5 border border-brand-primary bg-brand-primary px-3.5 text-left text-[10px] font-semibold text-brand-primary-foreground outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface-raised"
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
      className="shadcn-bento__card-preview"
    >
      <motion.div variants={cardParts} className="flex items-center justify-between gap-3 border-b border-border px-3.5 py-2.5">
        <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-brand-primary">Workspace</span>
        <span className="font-mono text-[8px] text-muted">OVERVIEW / 01</span>
      </motion.div>
      <motion.div variants={cardParts} className="px-3.5 py-3.5">
        <h4 className="text-[13px] font-semibold tracking-[-0.025em] text-foreground">Project overview</h4>
        <p className="mt-1.5 max-w-[26rem] text-[10px] leading-[1.7] text-muted">A composed surface built from distinct header, title and content primitives.</p>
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
      <div className="shadcn-bento__input-wrap relative">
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
          className="shadcn-bento__input-trace"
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

function SkeletonSpecimen({ prefersReduced }) {
  return (
    <div className="shadcn-bento__skeleton-preview">
      <div className="flex items-center gap-3">
        <div className="relative size-9 shrink-0 overflow-hidden border border-border bg-border/70">
          {!prefersReduced && <motion.span aria-hidden="true" initial={{ x: "-130%" }} whileInView={{ x: "230%" }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 1.05, delay: 0.35, ease: "linear", repeat: 1, repeatDelay: 0.22 }} className="shadcn-bento__skeleton-shimmer" />}
        </div>
        <div className="min-w-0 flex-1 space-y-2">
          <div className="relative h-2 w-2/5 overflow-hidden bg-border">
            {!prefersReduced && <motion.span aria-hidden="true" initial={{ x: "-130%" }} whileInView={{ x: "230%" }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 1.05, delay: 0.35, ease: "linear", repeat: 1, repeatDelay: 0.22 }} className="shadcn-bento__skeleton-shimmer" />}
          </div>
          <div className="relative h-2 w-3/5 overflow-hidden bg-border/75">
            {!prefersReduced && <motion.span aria-hidden="true" initial={{ x: "-130%" }} whileInView={{ x: "230%" }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 1.05, delay: 0.35, ease: "linear", repeat: 1, repeatDelay: 0.22 }} className="shadcn-bento__skeleton-shimmer" />}
          </div>
        </div>
      </div>
      <div className="relative h-[3.25rem] w-full overflow-hidden bg-border/65">
        {!prefersReduced && <motion.span aria-hidden="true" initial={{ x: "-130%" }} whileInView={{ x: "230%" }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 1.05, delay: 0.35, ease: "linear", repeat: 1, repeatDelay: 0.22 }} className="shadcn-bento__skeleton-shimmer" />}
      </div>
      <p className="text-[9px] text-muted">Placeholder geometry · no request is running.</p>
    </div>
  );
}

function SharedSetupFooter() {
  return (
    <footer className="shadcn-bento__footer">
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

  return (
    <section aria-labelledby="shadcn-heading" className="shadcn-specimen-scene relative isolate overflow-hidden bg-surface py-14 sm:py-16 lg:py-20">
      <div aria-hidden="true" className="shadcn-specimen-art">
        <span data-artwork="one" />
        <span data-artwork="two" />
        <span data-artwork="three" />
        <span data-artwork="four" />
        <span data-artwork="five" />
      </div>
      <Container className="relative z-10">
        <ShadcnHeader prefersReduced={prefersReduced} />

        <div className="shadcn-bento__eligibility mb-5 flex flex-wrap items-center gap-x-3 gap-y-2 sm:mb-6">
          <span className="border border-brand-primary/35 bg-brand-primary/[0.055] px-2.5 py-1.5 font-mono text-[8px] font-semibold uppercase tracking-[0.09em] text-brand-primary">Tailwind CSS v4 only</span>
          <span className="text-[9px] text-muted">Optional at setup</span>
          <span aria-hidden="true" className="hidden h-3 w-px bg-border sm:block" />
          <span className="text-[9px] text-muted">Button + Card selected by default</span>
          <span aria-hidden="true" className="hidden h-3 w-px bg-border sm:block" />
          <span className="font-mono text-[9px] tabular-nums text-foreground">06 supported primitives</span>
        </div>

        <motion.div
          variants={tileStagger}
          initial={prefersReduced ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          className="shadcn-bento__grid"
        >
          <motion.article variants={tileReveal} data-tile="card" className="shadcn-bento__tile">
            <TileHeading number="1" title="Card" description="A composed surface with reusable structure, not a one-off panel." source="src/components/ui/card.tsx / card.js" />
            <div className="shadcn-bento__card-stage">
              <CardSpecimen prefersReduced={prefersReduced} />
            </div>
          </motion.article>

          <motion.article variants={tileReveal} data-tile="button" className="shadcn-bento__tile">
            <TileHeading number="2" title="Button" description="Clear hierarchy across primary and secondary actions." source="src/components/ui/button.tsx / button.js" />
            <div className="mt-auto flex min-h-[68px] items-end">
              <ButtonSpecimen prefersReduced={prefersReduced} />
            </div>
          </motion.article>

          <motion.article variants={tileReveal} data-tile="input" className="shadcn-bento__tile">
            <TileHeading number="3" title="Input" description="A familiar field with a considered focus treatment." source="src/components/ui/input.tsx / input.js" />
            <div className="mt-auto pt-4">
              <InputSpecimen prefersReduced={prefersReduced} />
            </div>
          </motion.article>

          <motion.article variants={tileReveal} data-tile="separator" className="shadcn-bento__tile">
            <TileHeading number="4" title="Separator" description="A quiet structural divider for related content." source="src/components/ui/separator.tsx / separator.js" />
            <div className="mt-auto pt-3">
              <SeparatorSpecimen prefersReduced={prefersReduced} />
            </div>
          </motion.article>

          <motion.article variants={tileReveal} data-tile="label" className="shadcn-bento__tile">
            <TileHeading number="5" title="Label" description="Accessible form naming, visibly connected to its control." source="src/components/ui/label.tsx / label.js" />
            <div className="mt-auto pt-3">
              <LabelSpecimen prefersReduced={prefersReduced} />
            </div>
          </motion.article>

          <motion.article variants={tileReveal} data-tile="skeleton" className="shadcn-bento__tile">
            <TileHeading number="6" title="Skeleton" description="Loading geometry that gives a layout shape before data arrives." source="src/components/ui/skeleton.tsx / skeleton.js" />
            <div className="mt-auto pt-4">
              <SkeletonSpecimen prefersReduced={prefersReduced} />
            </div>
          </motion.article>
        </motion.div>

        <div className="shadcn-bento__setup-shell mt-4">
          <SharedSetupFooter />
        </div>
      </Container>
    </section>
  );
}
