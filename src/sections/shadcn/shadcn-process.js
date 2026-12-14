"use client";

import { ArrowUpRight, FileJson, Package } from "lucide-react";
import { defaultComponents, primitives, sharedDependencies, sharedFiles } from "./shadcn.data";

export function ShadcnProcess() {
  return (
    <div className="min-w-0">
      <div className="border-y border-border py-4">
        <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-muted">
          Availability
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <span className="inline-flex min-h-7 items-center border border-brand-primary/35 bg-brand-primary/8 px-2.5 font-mono text-[10px] font-semibold text-brand-primary">
            Tailwind CSS v4 only
          </span>
          <span className="text-[10px] text-muted">Optional during project setup</span>
        </div>
        <p className="mt-2 max-w-[520px] text-[11px] leading-relaxed text-muted">
          On the Global CSS path, the CLI skips the shadcn/ui prompt. When enabled, its initial component selection is:
        </p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {defaultComponents.map((id) => {
            const primitive = primitives.find((item) => item.id === id);
            return primitive ? (
              <span key={id} className="border border-border bg-surface-raised px-2 py-1 text-[10px] font-medium text-foreground">{primitive.label}</span>
            ) : null;
          })}
        </div>
      </div>

      <div className="py-5">
        <div className="mb-3 flex items-center gap-2">
          <FileJson size={15} className="text-brand-primary" aria-hidden="true" />
          <h3 className="text-[12px] font-semibold text-foreground">Shared generated files</h3>
        </div>
        <div className="divide-y divide-border">
          {sharedFiles.map((file) => (
            <div key={file.path} className="grid gap-1 py-3 sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] sm:gap-4">
              <code className="break-all font-mono text-[10px] text-foreground">{file.path}</code>
              <p className="text-[10px] leading-relaxed text-muted">{file.detail}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-border py-5">
        <div className="mb-3 flex items-center gap-2">
          <Package size={15} className="text-brand-primary" aria-hidden="true" />
          <h3 className="text-[12px] font-semibold text-foreground">Dependency rules</h3>
        </div>

        <div className="space-y-3">
          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[0.1em] text-muted">Every shadcn setup</p>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {sharedDependencies.map((dependency) => (
                <code key={dependency} className="border border-border bg-surface-raised px-2 py-1 font-mono text-[9px] text-foreground">
                  {dependency}
                </code>
              ))}
            </div>
          </div>
          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[0.1em] text-muted">Only when selected</p>
            <div className="mt-1.5 grid gap-2 sm:grid-cols-2">
              <div className="border-l-2 border-brand-primary/50 pl-3">
                <p className="text-[10px] font-medium text-foreground">Button</p>
                <p className="mt-0.5 font-mono text-[9px] leading-relaxed text-muted">class-variance-authority · @radix-ui/react-slot</p>
              </div>
              <div className="border-l-2 border-border pl-3">
                <p className="text-[10px] font-medium text-foreground">Separator</p>
                <p className="mt-0.5 font-mono text-[9px] leading-relaxed text-muted">@radix-ui/react-separator</p>
              </div>
            </div>
            <p className="mt-2 text-[10px] leading-relaxed text-muted">
              Card, Input, Label and Skeleton add no component-specific runtime package.
            </p>
          </div>
        </div>
      </div>

      <a
        href="#explore-wizard"
        className="inline-flex min-h-9 items-center gap-1.5 border-t border-border pt-3 text-[11px] font-medium text-brand-primary transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
      >
        Select components in the CLI
        <ArrowUpRight size={12} aria-hidden="true" />
      </a>
    </div>
  );
}
