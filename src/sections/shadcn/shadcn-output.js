"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Plus, Minus } from "lucide-react";
import { primitives, sharedDependencies } from "./shadcn.data";

function ComponentPreview({ activePrimitive, saved, onToggleSaved, email, onEmailChange }) {
  switch (activePrimitive.id) {
    case "button":
      return (
        <div className="flex min-h-[190px] flex-col justify-center gap-5">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onToggleSaved}
              className="inline-flex min-h-9 items-center gap-2 rounded-md bg-brand-primary px-4 text-[11px] font-semibold text-brand-primary-foreground transition-colors hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface-raised"
            >
              {saved ? <Check size={13} aria-hidden="true" /> : <Plus size={13} aria-hidden="true" />}
              {saved ? "Saved" : "Save project"}
            </button>
            <button type="button" disabled className="inline-flex min-h-9 items-center rounded-md border border-border bg-background px-4 text-[11px] font-medium text-muted opacity-55">
              Disabled
            </button>
          </div>
          <p className="text-[10px] text-muted">The primary example toggles its local preview state; no project is created or saved.</p>
        </div>
      );
    case "card":
      return (
        <div className="flex min-h-[190px] items-center">
          <article className="w-full max-w-[370px] rounded-xl border border-border bg-background text-foreground shadow-sm">
            <div className="p-5">
              <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-brand-primary">Workspace</p>
              <h4 className="mt-2 text-[14px] font-semibold">Project overview</h4>
              <p className="mt-1 text-[11px] leading-relaxed text-muted">A composed surface using Card, CardHeader, CardTitle and CardContent exports.</p>
            </div>
            <div className="border-t border-border px-5 py-3 text-[10px] text-muted">Updated just now · Preview content</div>
          </article>
        </div>
      );
    case "input":
      return (
        <div className="flex min-h-[190px] max-w-[380px] flex-col justify-center gap-2">
          <p className="text-[11px] font-medium text-foreground">Email address</p>
          <input
            type="email"
            value={email}
            onChange={(event) => onEmailChange(event.target.value)}
            placeholder="you@example.com"
            className="h-10 w-full rounded-md border border-border bg-background px-3 text-[12px] text-foreground outline-none placeholder:text-muted focus-visible:ring-2 focus-visible:ring-brand-primary"
          />
          <p className="text-[10px] text-muted">Editable input example; the value stays in this preview.</p>
        </div>
      );
    case "label":
      return (
        <div className="flex min-h-[190px] max-w-[380px] flex-col justify-center gap-2">
          <label htmlFor="shadcn-demo-label" className="text-[11px] font-medium leading-none text-foreground">Account name</label>
          <input
            id="shadcn-demo-label"
            defaultValue="Vishal's workspace"
            className="h-10 w-full rounded-md border border-border bg-background px-3 text-[12px] text-foreground outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
          />
          <p className="text-[10px] text-muted">Label connects to its control through the htmlFor / id pair.</p>
        </div>
      );
    case "separator":
      return (
        <div className="flex min-h-[190px] max-w-[380px] flex-col justify-center">
          <div className="flex items-center justify-between py-3">
            <span className="text-[12px] font-medium text-foreground">General settings</span>
            <span className="text-[10px] text-muted">Section 01</span>
          </div>
          <div role="separator" className="h-px w-full bg-border" />
          <div className="flex items-center justify-between py-3">
            <span className="text-[12px] font-medium text-foreground">Notifications</span>
            <span className="text-[10px] text-muted">Section 02</span>
          </div>
          <div role="separator" className="h-px w-full bg-border" />
          <div className="flex items-center justify-between py-3">
            <span className="text-[12px] font-medium text-foreground">Privacy</span>
            <span className="text-[10px] text-muted">Section 03</span>
          </div>
        </div>
      );
    case "skeleton":
      return (
        <div className="flex min-h-[190px] max-w-[380px] flex-col justify-center gap-4">
          <div className="flex items-center gap-3">
            <div className="size-10 rounded-full bg-border motion-safe:animate-pulse motion-reduce:animate-none" />
            <div className="min-w-0 flex-1 space-y-2">
              <div className="h-2.5 w-2/5 rounded-md bg-border motion-safe:animate-pulse motion-reduce:animate-none" />
              <div className="h-2 w-3/5 rounded-md bg-border/70 motion-safe:animate-pulse motion-reduce:animate-none" />
            </div>
          </div>
          <div className="h-20 w-full rounded-md bg-border/70 motion-safe:animate-pulse motion-reduce:animate-none" />
          <div className="h-2.5 w-4/5 rounded-md bg-border motion-safe:animate-pulse motion-reduce:animate-none" />
          <p className="text-[10px] text-muted">Static placeholder geometry; no data request is made.</p>
        </div>
      );
    default:
      return null;
  }
}

export function ShadcnOutput({ activeId, onActiveChange, saved, onToggleSaved, email, onEmailChange, prefersReduced }) {
  const activePrimitive = primitives.find((item) => item.id === activeId) || primitives[0];
  const dependencies = [...sharedDependencies, ...activePrimitive.extraDependencies];
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div className="min-w-0">
      <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-muted">Component inspector</p>
          <h3 className="mt-1 text-[13px] font-semibold text-foreground">Preview a supported primitive</h3>
        </div>
        <span className="font-mono text-[9px] text-muted">Visual example · not a generator setting</span>
      </div>

      <div className="overflow-hidden rounded-[4px] border border-border bg-surface-raised">
        <div className="border-b border-border px-3 py-3 sm:px-4">
          <div role="group" aria-label="Inspect a component" className="grid grid-cols-3 gap-1.5 sm:grid-cols-6">
            {primitives.map((primitive) => (
              <button
                key={primitive.id}
                type="button"
                aria-pressed={primitive.id === activePrimitive.id}
                onClick={() => {
                  onActiveChange(primitive.id);
                  setShowDetails(false);
                }}
                className={
                  "min-h-8 border px-2 text-[10px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary " +
                  (primitive.id === activePrimitive.id
                    ? "border-brand-primary/45 bg-brand-primary/8 text-brand-primary"
                    : "border-transparent text-muted hover:border-border hover:text-foreground")
                }
              >
                {primitive.label}
              </button>
            ))}
          </div>
        </div>

        <div className="px-4 py-4 sm:px-5">
          <div className="mb-3 flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[13px] font-semibold text-foreground">{activePrimitive.label}</p>
              <p className="mt-1 max-w-[420px] text-[10px] leading-relaxed text-muted">{activePrimitive.description}</p>
            </div>
            <span className="shrink-0 border border-border px-2 py-1 font-mono text-[9px] text-muted">Generated component</span>
          </div>

          <div
            className="min-h-[190px] border-y border-border bg-background px-3 py-4 sm:px-5"
            aria-label={`${activePrimitive.label} visual example`}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activePrimitive.id}
                initial={prefersReduced ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -3 }}
                transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              >
                <ComponentPreview
                  activePrimitive={activePrimitive}
                  saved={saved}
                  onToggleSaved={onToggleSaved}
                  email={email}
                  onEmailChange={onEmailChange}
                />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="grid gap-3 py-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
            <div className="min-w-0">
              <p className="text-[9px] font-semibold uppercase tracking-[0.1em] text-muted">Generated source</p>
              <code className="mt-1 block break-all font-mono text-[10px] leading-relaxed text-foreground">{activePrimitive.file}</code>
              <p className="mt-1 text-[9px] leading-relaxed text-muted">File extension follows the selected JavaScript or TypeScript language.</p>
              <button
                type="button"
                onClick={() => setShowDetails((value) => !value)}
                aria-expanded={showDetails}
                className="mt-3 inline-flex items-center gap-1.5 text-[10px] font-medium text-brand-primary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
              >
                {showDetails ? <Minus size={12} /> : <Plus size={12} />}
                {showDetails ? "Hide exports" : "View exports"}
              </button>
              <AnimatePresence initial={false}>
                {showDetails ? (
                  <motion.p
                    initial={prefersReduced ? false : { opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
                    transition={{ duration: 0.18 }}
                    className="mt-2 overflow-hidden font-mono text-[9px] leading-relaxed text-muted"
                  >
                    {activePrimitive.exports}
                  </motion.p>
                ) : null}
              </AnimatePresence>
            </div>
            <div className="min-w-0 border-l border-border pl-3 sm:pl-4">
              <p className="text-[9px] font-semibold uppercase tracking-[0.1em] text-muted">Packages for this primitive</p>
              <div className="mt-1.5 flex flex-wrap gap-1">
                {dependencies.map((dependency) => (
                  <code key={dependency} className="max-w-full break-all border border-border bg-surface px-1.5 py-1 font-mono text-[9px] text-foreground">{dependency}</code>
                ))}
              </div>
              <p className="mt-2 text-[9px] leading-relaxed text-muted">{activePrimitive.dependencyNote}</p>
            </div>
          </div>
        </div>
      </div>
      <p className="mt-2 text-[9px] leading-relaxed text-muted">
        The CLI selection controls which files are written. This inspector only demonstrates one supported component at a time.
      </p>
    </div>
  );
}
