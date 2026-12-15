"use client";

import { useReducedMotion, motion } from "motion/react";
import { Container } from "@/components/common/container";
import { ShadcnHeader } from "./shadcn-header";
import { defaultComponents, primitives, sharedDependencies, sharedFiles } from "./shadcn.data";

const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.055, delayChildren: 0.04 } } };
const reveal = { hidden: { opacity: 0, y: 9 }, visible: { opacity: 1, y: 0, transition: { duration: 0.38, ease: [0.22, 1, 0.36, 1] } } };

function PrimitiveSample({ id }) {
  switch (id) {
    case "button":
      return <div className="flex min-h-[92px] flex-wrap items-center gap-2"><span className="inline-flex min-h-9 items-center border border-brand-primary bg-brand-primary px-3.5 text-[10px] font-semibold text-brand-primary-foreground">Primary action</span><span className="inline-flex min-h-9 items-center border border-border px-3.5 text-[10px] font-medium text-muted">Secondary</span></div>;
    case "card":
      return <article className="min-h-[92px] border border-border bg-background p-3"><p className="font-mono text-[8px] uppercase tracking-[0.12em] text-brand-primary">Workspace</p><h4 className="mt-2 text-[12px] font-semibold text-foreground">Project overview</h4><p className="mt-1 text-[10px] leading-relaxed text-muted">A composed Card with header, title and content exports.</p></article>;
    case "input":
      return <div className="flex min-h-[92px] flex-col justify-center gap-2"><label htmlFor="primitive-preview-input" className="text-[10px] font-medium text-foreground">Project name</label><input id="primitive-preview-input" readOnly value="my-project" className="h-9 w-full border border-border bg-background px-2.5 text-[10px] text-foreground outline-none" /></div>;
    case "label":
      return <div className="flex min-h-[92px] flex-col justify-center gap-2"><label htmlFor="primitive-preview-label" className="text-[10px] font-medium text-foreground">Account email</label><input id="primitive-preview-label" readOnly value="you@example.com" className="h-9 w-full border border-border bg-background px-2.5 text-[10px] text-muted outline-none" /></div>;
    case "separator":
      return <div className="flex min-h-[92px] flex-col justify-center">{["General", "Preferences", "Privacy"].map((item, index) => <div key={item}><div className="flex items-center justify-between py-2"><span className="text-[10px] text-foreground">{item}</span><span className="font-mono text-[8px] text-muted">0{index + 1}</span></div>{index < 2 ? <div className="h-px bg-border" role="separator" /> : null}</div>)}</div>;
    case "skeleton":
      return <div className="flex min-h-[92px] flex-col justify-center gap-3"><div className="flex items-center gap-2.5"><span className="size-8 bg-border/80" /><span className="flex-1 space-y-2"><span className="block h-2 w-2/5 bg-border" /><span className="block h-2 w-3/5 bg-border/70" /></span></div><span className="block h-8 w-full bg-border/65" /></div>;
    default: return null;
  }
}

function ConfigurationRail() {
  return <aside className="shadcn-specimen__configuration min-w-0 overflow-hidden">
    <div className="border-b border-border px-4 py-4 sm:px-5">
      <p className="font-mono text-[8px] font-semibold uppercase tracking-[0.15em] text-brand-primary">Setup boundary / 01</p>
      <h3 className="mt-2 text-[13px] font-semibold text-foreground">Configuration</h3>
      <p className="mt-1 text-[10px] leading-[1.7] text-muted">shadcn/ui is available only when Tailwind CSS v4 is selected. The Global CSS path skips this prompt.</p>
      <div className="mt-3 flex flex-wrap items-center gap-2"><span className="border border-brand-primary/35 bg-brand-primary/8 px-2.5 py-1 font-mono text-[9px] font-semibold text-brand-primary">Tailwind CSS v4 only</span><span className="text-[9px] text-muted">Optional at setup</span></div>
    </div>
    <div className="border-b border-border px-4 py-4 sm:px-5">
      <p className="font-mono text-[8px] font-semibold uppercase tracking-[0.13em] text-muted">Initial component selection</p>
      <div className="mt-2 flex flex-wrap gap-2">{defaultComponents.map(id => <span key={id} className="border border-border bg-background px-2.5 py-1 text-[10px] font-medium text-foreground">{primitives.find(item => item.id === id)?.label || id}</span>)}</div>
      <p className="mt-2 text-[9px] leading-[1.65] text-muted">Button and Card are selected initially. Visitors can change the selection, including choosing none.</p>
    </div>
    <div className="border-b border-border px-4 py-4 sm:px-5">
      <p className="font-mono text-[8px] font-semibold uppercase tracking-[0.13em] text-muted">Shared dependencies</p>
      <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1.5">{sharedDependencies.map(dep => <code key={dep} className="font-mono text-[10px] text-foreground">{dep}</code>)}</div>
      <p className="mt-2 text-[9px] leading-[1.65] text-muted">Included for every shadcn setup. Component-specific packages remain conditional.</p>
    </div>
    <div className="px-4 py-4 sm:px-5">
      <p className="font-mono text-[8px] font-semibold uppercase tracking-[0.13em] text-muted">Shared files</p>
      <div className="mt-2 divide-y divide-border/70">{sharedFiles.map(file => <div key={file.path} className="py-2.5 first:pt-0"><code className="block break-all font-mono text-[9px] leading-[1.6] text-foreground">{file.path}</code><p className="mt-1 text-[9px] leading-[1.6] text-muted">{file.detail}</p></div>)}</div>
    </div>
  </aside>;
}

export function ShadcnSection() {
  const prefersReduced = useReducedMotion();
  return <section aria-labelledby="shadcn-heading" className="shadcn-specimen-scene relative isolate overflow-hidden bg-surface py-14 sm:py-16 lg:py-20">
    <div aria-hidden="true" className="shadcn-specimen-art" />
    <Container className="relative z-10">
      <ShadcnHeader prefersReduced={prefersReduced} />
      <div className="grid min-w-0 items-start gap-5 lg:grid-cols-[minmax(225px,0.72fr)_minmax(0,1.28fr)] lg:gap-8 xl:gap-10">
        <ConfigurationRail />
        <div className="shadcn-specimen__workspace min-w-0">
          <header className="flex flex-wrap items-end justify-between gap-3 border-b border-border px-4 py-4 sm:px-5">
            <div><p className="font-mono text-[8px] font-semibold uppercase tracking-[0.15em] text-brand-primary">Component register / 02</p><h3 className="mt-1.5 text-[13px] font-semibold text-foreground">Supported component specimens</h3></div>
            <span className="font-mono text-[8px] uppercase tracking-[0.1em] text-muted">06 supported · static preview</span>
          </header>
          <motion.div variants={stagger} initial={prefersReduced ? false : "hidden"} whileInView="visible" viewport={{ once: true, amount: 0.12 }} className="grid min-w-0 grid-cols-1 sm:grid-cols-2">
            {primitives.map((primitive,index) => <motion.article key={primitive.id} variants={reveal} className={"shadcn-specimen__item min-w-0 border-t border-border/80 px-4 py-4 sm:px-5 sm:py-5 " + (index%2===0 ? "sm:border-r " : "") + (index<2 ? "sm:border-t-0" : "")}>
              <div className="flex items-baseline justify-between gap-2"><h4 className="text-[11px] font-semibold text-foreground">{primitive.label}</h4><span className="font-mono text-[8px] tabular-nums text-muted/80">0{index+1}</span></div>
              <p className="mt-1.5 min-h-[34px] text-[9px] leading-[1.65] text-muted">{primitive.description}</p>
              <div className="shadcn-specimen__preview mt-3"><PrimitiveSample id={primitive.id} /></div>
              <div className="mt-3 flex min-w-0 items-start gap-2"><span className="shrink-0 pt-px font-mono text-[7px] font-semibold uppercase tracking-[0.1em] text-muted">Source</span><code className="min-w-0 break-all font-mono text-[8px] leading-[1.6] text-foreground/80">{primitive.file}</code></div>
            </motion.article>)}
          </motion.div>
          <div className="border-t border-border bg-surface/75 px-4 py-4 sm:px-5">
            <p className="mb-3 font-mono text-[8px] font-semibold uppercase tracking-[0.14em] text-muted">Conditional component dependencies</p>
            <div className="grid gap-3 sm:grid-cols-2 sm:gap-5">
              <div><p className="text-[10px] font-semibold text-foreground">Button when selected</p><code className="mt-1 block break-words font-mono text-[9px] leading-[1.65] text-muted">class-variance-authority · @radix-ui/react-slot</code></div>
              <div><p className="text-[10px] font-semibold text-foreground">Separator when selected</p><code className="mt-1 block break-words font-mono text-[9px] leading-[1.65] text-muted">@radix-ui/react-separator</code></div>
            </div>
            <p className="mt-3 border-t border-border/70 pt-3 text-[9px] leading-[1.65] text-muted">Card, Input, Label and Skeleton add no component-specific runtime package. The generated source extension follows the JavaScript or TypeScript choice.</p>
          </div>
        </div>
      </div>
    </Container>
  </section>;
}
