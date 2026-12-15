"use client";

import { useReducedMotion } from "motion/react";
import { Container } from "@/components/common/container";
import { ShadcnHeader } from "./shadcn-header";
import { defaultComponents, primitives, sharedDependencies, sharedFiles } from "./shadcn.data";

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
    default:
      return null;
  }
}

export function ShadcnSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section aria-labelledby="shadcn-heading" className="shadcn-specimen-scene relative isolate overflow-hidden bg-background py-14 sm:py-16 lg:py-20">
      <div aria-hidden="true" className="shadcn-specimen-art" />
      <Container className="relative z-10">
        <ShadcnHeader prefersReduced={prefersReduced} />

        <div className="grid gap-9 lg:grid-cols-[minmax(230px,0.72fr)_minmax(0,1.28fr)] lg:gap-14">
          <aside className="min-w-0">
            <div className="border-y border-border-strong py-4">
              <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-muted">Availability</p>
              <div className="mt-2 flex flex-wrap items-center gap-2"><span className="border border-brand-primary/35 bg-brand-primary/8 px-2.5 py-1 font-mono text-[9px] font-semibold text-brand-primary">Tailwind CSS v4 only</span><span className="text-[10px] text-muted">Optional at setup</span></div>
              <p className="mt-2 text-[11px] leading-relaxed text-muted">The Global CSS path skips the shadcn/ui prompt. The CLI's initial component selection when enabled is:</p>
              <div className="mt-2 flex gap-3 text-[10px] font-medium text-foreground">{defaultComponents.map((id) => <span key={id}>{primitives.find((item) => item.id === id)?.label || id}</span>)}</div>
            </div>

            <div className="border-b border-border py-4">
              <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-muted">Shared dependencies</p>
              <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1.5">{sharedDependencies.map((dependency) => <code key={dependency} className="font-mono text-[10px] text-foreground">{dependency}</code>)}</div>
              <p className="mt-2 text-[10px] leading-relaxed text-muted">These utilities are included for the shadcn path. Component-specific packages are conditional.</p>
            </div>

            <div className="border-b border-border py-4">
              <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-muted">Shared files</p>
              <div className="mt-2 divide-y divide-border/70">{sharedFiles.map((file) => <div key={file.path} className="py-2.5 first:pt-0"><code className="break-all font-mono text-[9px] text-foreground">{file.path}</code><p className="mt-1 text-[9px] leading-relaxed text-muted">{file.detail}</p></div>)}</div>
            </div>
          </aside>

          <div className="min-w-0">
            <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2 border-b border-border-strong pb-3"><h3 className="text-[13px] font-semibold text-foreground">Supported component specimens</h3><span className="font-mono text-[9px] text-muted">STATIC PREVIEW · NO CONFIGURATION</span></div>
            <div className="grid gap-x-5 sm:grid-cols-2 xl:grid-cols-3">
              {primitives.map((primitive, index) => (
                <div key={primitive.id} className={"min-w-0 border-b border-border/80 py-4 " + (index % 2 === 0 ? "sm:pr-4 xl:pr-5" : "sm:pl-4 xl:pl-5")}>
                  <div className="flex items-baseline justify-between gap-2"><h4 className="text-[11px] font-semibold text-foreground">{primitive.label}</h4><span className="font-mono text-[8px] text-muted/65">0{index + 1}</span></div>
                  <p className="mt-1 min-h-[32px] text-[9px] leading-relaxed text-muted">{primitive.description}</p>
                  <PrimitiveSample id={primitive.id} />
                  <code className="mt-2 block break-words font-mono text-[8px] leading-relaxed text-muted/75">{primitive.file}</code>
                </div>
              ))}
            </div>

            <div className="mt-6 grid gap-3 border-t border-border-strong pt-4 sm:grid-cols-2">
              <div><p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-muted">Button when selected</p><p className="mt-1 font-mono text-[9px] leading-relaxed text-foreground">class-variance-authority · @radix-ui/react-slot</p></div>
              <div><p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-muted">Separator when selected</p><p className="mt-1 font-mono text-[9px] leading-relaxed text-foreground">@radix-ui/react-separator</p></div>
            </div>
            <p className="mt-3 text-[9px] leading-relaxed text-muted">Card, Input, Label and Skeleton do not add a component-specific runtime package. The generated source extension follows the JavaScript or TypeScript choice.</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
