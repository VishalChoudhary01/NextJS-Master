"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, Folder, Terminal } from "lucide-react";

const projectTypes = [
  { id: "landing", label: "Landing Page", detail: "Single-page marketing site" },
  { id: "website", label: "Website", detail: "Multi-page public site" },
  { id: "dashboard", label: "Dashboard", detail: "Application shell + features" },
];

const outputByType = {
  landing: [
    "src/sections/hero/index.tsx",
    "src/sections/features/index.tsx",
    "src/sections/cta/index.tsx",
  ],
  website: [
    "src/app/about/page.tsx",
    "src/app/contact/page.tsx",
    "src/app/layout.tsx",
  ],
  dashboard: [
    "src/app/(dashboard)/layout.tsx",
    "src/app/(dashboard)/overview/page.tsx",
    "src/app/(dashboard)/users/page.tsx",
  ],
};

export function GeneratorPreview({ prefersReduced }) {
  const [selectedProject, setSelectedProject] = useState("landing");
  const selected = projectTypes.find((item) => item.id === selectedProject);
  const output = useMemo(() => outputByType[selectedProject], [selectedProject]);

  return (
    <div className="relative mx-auto w-full max-w-[720px]">
      <div aria-hidden="true" className="absolute -inset-5 -z-10 rounded-[14px] border border-brand-primary/10 sm:-inset-7" />
      <div className="hero-terminal">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-surface px-4 py-3 sm:px-5">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex size-7 items-center justify-center rounded-[3px] bg-brand-primary/10 text-brand-primary">
              <Terminal size={15} />
            </span>
            <div>
              <p className="text-[12px] font-semibold text-foreground">nextjs-master-setup</p>
              <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted">Configuration preview</p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-[3px] border border-border bg-surface-raised px-2 py-1 font-mono text-[9px] uppercase tracking-[0.08em] text-muted">
            <span className="size-1.5 rounded-full bg-brand-primary" />
            Preview only
          </span>
        </div>

        <div className="p-4 font-mono sm:p-5">
          <p className="text-[11px] text-[#B6B1A4] sm:text-[12px]">
            <span className="mr-2 text-[#EBC45D]">$</span>npx nextjs-master-setup@latest
          </p>

          <div className="mt-5">
            <p className="text-[10px] uppercase tracking-[0.1em] text-[#B6B1A4]">01 / Project</p>
            <p className="mt-2 text-[12px] leading-relaxed text-[#F2F0E9] sm:text-[13px]">
              <span className="mr-2 text-[#EBC45D]">?</span>What are you building?
            </p>
          </div>

          <div className="mt-3 grid gap-2 sm:grid-cols-3">
            {projectTypes.map((item) => {
              const active = selectedProject === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedProject(item.id)}
                  className={
                    "min-w-0 rounded-[4px] border px-3 py-2.5 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EBC45D] " +
                    (active
                      ? "border-[#EBC45D]/70 bg-[#EBC45D]/10 text-[#F2F0E9]"
                      : "border-white/10 bg-white/[0.025] text-[#B6B1A4] hover:border-white/25 hover:text-[#F2F0E9]")
                  }
                >
                  <span className="flex items-center justify-between gap-2 text-[11px] font-medium">
                    {item.label}
                    {active ? <Check size={13} className="shrink-0 text-[#EBC45D]" /> : null}
                  </span>
                  <span className="mt-1 block font-sans text-[10px] leading-relaxed text-[#B6B1A4]">{item.detail}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-5 border-t border-white/10 pt-4">
            <div className="flex items-center justify-between gap-3">
              <span className="text-[10px] uppercase tracking-[0.1em] text-[#B6B1A4]">Selected TypeScript structure</span>
              <span className="font-sans text-[10px] text-[#B6B1A4]">{selected.label}</span>
            </div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={selectedProject}
                initial={prefersReduced ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
                transition={{ duration: 0.18 }}
                className="mt-3 space-y-2"
              >
                {output.map((path) => (
                  <div key={path} className="flex min-w-0 items-center gap-2 text-[10px] text-[#D5D0C5] sm:text-[11px]">
                    <Folder size={12} className="shrink-0 text-[#EBC45D]/80" aria-hidden="true" />
                    <span className="min-w-0 overflow-x-auto whitespace-nowrap">{path}</span>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3">
            <span className="font-sans text-[10px] text-[#B6B1A4]">No command is executed in this browser preview.</span>
            <a href="#explore-wizard" className="inline-flex items-center gap-1.5 font-sans text-[11px] font-medium text-[#EBC45D] hover:text-white">
              Explore all choices
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
