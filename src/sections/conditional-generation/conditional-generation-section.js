"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronRight,
  Copy,
  Folder,
  FolderTree,
  Package,
  RotateCcw,
  Terminal,
} from "lucide-react";
import { Container } from "@/components/common/container";
import {
  generatorSnapshot,
  isFieldVisible,
  wizardDefaults,
  wizardGroups,
} from "@/data/cli-preview/wizard-schema";
import { buildInstallCommand, deriveProjectOutput } from "@/data/cli-preview/derive-output";

function OptionButton({ active, children, onClick, description }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={
        "wizard-option flex min-h-9 items-center justify-between gap-3 px-3 py-2 text-left text-[12px] " +
        (active ? "text-brand-primary" : "text-muted hover:border-border hover:bg-surface hover:text-foreground")
      }
    >
      <span className="min-w-0">
        <span className="block font-medium">{children}</span>
        {description ? <span className="mt-0.5 block text-[10px] leading-relaxed text-muted">{description}</span> : null}
      </span>
      {active ? <Check size={14} className="shrink-0" aria-hidden="true" /> : null}
    </button>
  );
}

function Field({ field, config, onChange }) {
  const value = config[field.id];

  if (field.type === "text") {
    return (
      <label className="block">
        <span className="block text-[12px] font-medium text-foreground">{field.label}</span>
        {field.description ? <span className="mt-1 block text-[11px] leading-relaxed text-muted">{field.description}</span> : null}
        <input
          value={value}
          onChange={(event) => onChange(field.id, event.target.value)}
          placeholder={field.placeholder}
          spellCheck={false}
          className="mt-2 h-10 w-full rounded-[4px] border border-border bg-background px-3 font-mono text-[12px] text-foreground outline-none transition-colors placeholder:text-muted/60 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/15"
        />
      </label>
    );
  }

  if (field.type === "toggle") {
    return (
      <div>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[12px] font-medium text-foreground">{field.label}</p>
            {field.description ? <p className="mt-1 max-w-[420px] text-[11px] leading-relaxed text-muted">{field.description}</p> : null}
          </div>
          <div className="flex shrink-0 items-center gap-1 rounded-[4px] border border-border bg-background p-0.5">
            {[true, false].map((choice) => (
              <button
                key={String(choice)}
                type="button"
                aria-pressed={value === choice}
                onClick={() => onChange(field.id, choice)}
                className={
                  "min-w-12 rounded-[3px] px-3 py-1.5 text-[11px] font-medium transition-colors " +
                  (value === choice
                    ? "bg-brand-primary text-brand-primary-foreground"
                    : "text-muted hover:text-foreground")
                }
              >
                {choice ? "Yes" : "No"}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (field.type === "select") {
    return (
      <fieldset>
        <legend className="text-[12px] font-medium text-foreground">{field.label}</legend>
        {field.description ? <p className="mt-1 text-[11px] leading-relaxed text-muted">{field.description}</p> : null}
        <div className="mt-2 flex flex-wrap gap-2">
          {field.options.map((option) => (
            <OptionButton
              key={option.value}
              active={value === option.value}
              onClick={() => onChange(field.id, option.value)}
              description={option.detail}
            >
              {option.label}
            </OptionButton>
          ))}
        </div>
      </fieldset>
    );
  }

  if (field.type === "multi") {
    const selected = Array.isArray(value) ? value : [];
    return (
      <fieldset>
        <legend className="text-[12px] font-medium text-foreground">{field.label}</legend>
        {field.description ? <p className="mt-1 text-[11px] leading-relaxed text-muted">{field.description}</p> : null}
        <div className="mt-2 flex flex-wrap gap-2">
          {field.options.map((option) => {
            const active = selected.includes(option.value);
            return (
              <OptionButton
                key={option.value}
                active={active}
                onClick={() => onChange(
                  field.id,
                  active
                    ? selected.filter((item) => item !== option.value)
                    : [...selected, option.value]
                )}
              >
                {option.label}
              </OptionButton>
            );
          })}
        </div>
      </fieldset>
    );
  }

  return null;
}

function ProgressRail({ activeIndex, completed, onSelect }) {
  return (
    <div className="-mx-1 overflow-x-auto px-1 pb-2">
      <div className="relative flex min-w-[640px] items-start">
        <div className="absolute left-[8%] right-[8%] top-[17px] h-px bg-border" aria-hidden="true">
          <motion.div
            className="h-full origin-left bg-brand-primary"
            animate={{ scaleX: completed.length / wizardGroups.length }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
        {wizardGroups.map((group, index) => {
          const isComplete = completed.includes(group.id);
          const isActive = activeIndex === index;
          return (
            <div key={group.id} className="relative z-10 flex flex-1 justify-center">
              <button
                type="button"
                onClick={() => onSelect(index)}
                aria-current={isActive ? "step" : undefined}
                className="group flex min-w-0 flex-col items-center gap-2 px-2 text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <span
                  className="wizard-progress-panel flex size-[35px] items-center justify-center text-[11px] font-semibold tabular-nums transition-colors"
                  data-active={isActive}
                  data-complete={isComplete}
                >
                  {isComplete ? <Check size={15} aria-hidden="true" /> : String(index + 1).padStart(2, "0")}
                </span>
                <span className={"whitespace-nowrap text-[10px] font-medium " + (isActive ? "text-foreground" : isComplete ? "text-brand-primary" : "text-muted")}>
                  {group.label}
                </span>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function OutputPanel({ output, config, command }) {
  const visibleFiles = output.files.slice(0, 14);
  const remaining = Math.max(0, output.files.length - visibleFiles.length);

  return (
    <aside className="overflow-hidden rounded-[6px] border border-border bg-surface-raised" aria-label="Generated structure preview">
      <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
        <div>
          <p className="text-[12px] font-semibold text-foreground">Generated structure</p>
          <p className="mt-0.5 text-[10px] text-muted">Updates from your selections</p>
        </div>
        <span className="rounded-[3px] border border-brand-primary/30 bg-brand-primary/8 px-2 py-1 font-mono text-[9px] uppercase tracking-wide text-brand-primary">Preview</span>
      </div>

      <div className="border-b border-border px-4 py-3">
        <p className="mb-2 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.1em] text-muted">
          <Package size={12} aria-hidden="true" /> Selected dependencies
        </p>
        {output.dependencies.length || output.devDependencies.length ? (
          <div className="flex flex-wrap gap-1.5">
            {[...output.dependencies, ...output.devDependencies].slice(0, 12).map((dependency) => (
              <span key={dependency} className="max-w-full rounded-[3px] border border-border bg-background px-2 py-1 font-mono text-[9px] text-foreground">
                {dependency}
              </span>
            ))}
            {[...output.dependencies, ...output.devDependencies].length > 12 ? (
              <span className="px-1 py-1 font-mono text-[9px] text-muted">
                +{[...output.dependencies, ...output.devDependencies].length - 12} more
              </span>
            ) : null}
          </div>
        ) : (
          <p className="text-[11px] text-muted">No optional packages selected.</p>
        )}
        <p className="mt-2 text-[10px] text-muted">
          {output.dependencies.length} runtime · {output.devDependencies.length} development
        </p>
      </div>

      <div className="px-4 py-3">
        <p className="mb-2 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.1em] text-muted">
          <FolderTree size={12} aria-hidden="true" /> Files in this configuration
        </p>
        <div className="space-y-1.5">
          {visibleFiles.map((file) => (
            <div key={file} className="flex min-w-0 items-center gap-2 font-mono text-[9px] leading-relaxed text-muted">
              <Folder size={11} className="shrink-0 text-brand-primary/70" aria-hidden="true" />
              <span className="min-w-0 overflow-x-auto whitespace-nowrap">{file}</span>
            </div>
          ))}
          {remaining > 0 ? <p className="pt-1 text-[10px] text-muted">and {remaining} more generated files</p> : null}
        </div>
      </div>

      <div className="border-t border-border bg-surface px-4 py-3">
        <p className="text-[9px] font-semibold uppercase tracking-[0.1em] text-muted">Command for this setup</p>
        <code className="mt-1.5 block overflow-x-auto whitespace-nowrap font-mono text-[10px] text-foreground">{command}</code>
        <p className="mt-2 text-[10px] leading-relaxed text-muted">This is a configuration preview. Nothing is installed or generated in your browser.</p>
      </div>
    </aside>
  );
}

export function ConditionalGenerationSection() {
  const prefersReducedMotion = useReducedMotion();
  const [config, setConfig] = useState(wizardDefaults);
  const [activeIndex, setActiveIndex] = useState(0);
  const [completed, setCompleted] = useState([]);
  const [copied, setCopied] = useState(false);
  const output = useMemo(() => deriveProjectOutput(config), [config]);
  const command = useMemo(() => buildInstallCommand(config), [config]);
  const group = wizardGroups[activeIndex];
  const schemaGroup = wizardGroups[activeIndex];

  function changeValue(key, value) {
    setConfig((previous) => {
      const next = { ...previous, [key]: value };
      if (key === "styling" && value === "global-css") {
        next.useShadcn = false;
        next.useClsx = false;
        next.useTailwindMerge = false;
      }
      if (key === "styling" && value === "tailwind" && previous.styling === "global-css") {
        next.useTailwindMerge = true;
      }
      if (key === "projectType") {
        const touched = previous.__touched || {};
        if (!touched.useMotion) next.useMotion = value !== "dashboard";
        if (!touched.useLenis) next.useLenis = value !== "dashboard";
      }
      next.__touched = { ...(previous.__touched || {}), [key]: true };
      return next;
    });
    setCompleted((previous) => previous.filter((id) => wizardGroups.findIndex((item) => item.id === id) < activeIndex));
  }

  const visibleFields = schemaGroup.fields.filter((field) => isFieldVisible(field, config));

  function continueGroup() {
    setCompleted((previous) => previous.includes(group.id) ? previous : [...previous, group.id]);
    if (activeIndex < wizardGroups.length - 1) {
      setActiveIndex((previous) => previous + 1);
    }
  }

  function resetPreview() {
    setConfig(wizardDefaults);
    setActiveIndex(0);
    setCompleted([]);
    setCopied(false);
  }

  async function copyCommand() {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section
      id="explore-wizard"
      aria-labelledby="conditional-heading"
      className="scroll-mt-20 bg-surface py-14 sm:py-16 lg:py-20"
    >
      <Container>
        <div className="mx-auto mb-9 max-w-[680px] text-center">
          <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-brand-primary">Explore / Interactive configuration</p>
          <h2 id="conditional-heading" className="mt-3 text-[clamp(1.9rem,3.5vw,2.8rem)] font-semibold tracking-[-0.05em] text-foreground">
            Build your setup, one choice at a time.
          </h2>
          <p className="mt-3 text-[14px] leading-relaxed text-muted">
            Follow the same choices as the CLI. Change the stack and watch the dependency and file preview adapt.
          </p>
        </div>

        <ProgressRail
          activeIndex={activeIndex}
          completed={completed}
          onSelect={setActiveIndex}
        />

        <div className="mt-5 grid items-start gap-5 xl:grid-cols-[minmax(0,1.3fr)_minmax(360px,0.9fr)] xl:gap-6">
          <div className="terminal-pane min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-5">
              <div className="flex items-center gap-2.5">
                <Terminal size={15} className="text-[#EBC45D]" aria-hidden="true" />
                <div>
                  <p className="text-[11px] font-semibold text-[#F2F0E9]">nextjs-master-setup</p>
                  <p className="mt-0.5 font-mono text-[9px] text-[#B6B1A4]">wizard preview · source v{generatorSnapshot.packageVersion}</p>
                </div>
              </div>
              <button type="button" onClick={resetPreview} className="inline-flex items-center gap-1.5 text-[10px] text-[#B6B1A4] transition-colors hover:text-[#F2F0E9]">
                <RotateCcw size={12} aria-hidden="true" /> Reset
              </button>
            </div>

            <div className="p-4 sm:p-5">
              <p className="overflow-x-auto whitespace-nowrap font-mono text-[10px] text-[#B6B1A4]">
                <span className="mr-2 text-[#EBC45D]">$</span>{command}
              </p>

              <div className="mt-6 flex items-start gap-3 border-b border-white/10 pb-4">
                <span className="font-mono text-[10px] text-[#EBC45D]">{group.eyebrow}</span>
                <div>
                  <h3 className="text-[16px] font-semibold tracking-tight text-[#F2F0E9]">{group.title}</h3>
                  <p className="mt-1 text-[11px] leading-relaxed text-[#B6B1A4]">{group.description}</p>
                </div>
              </div>

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={group.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-5 space-y-5"
                >
                  {visibleFields.map((field) => (
                    <Field key={field.id} field={field} config={config} onChange={changeValue} />
                  ))}
                </motion.div>
              </AnimatePresence>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                <button
                  type="button"
                  disabled={activeIndex === 0}
                  onClick={() => setActiveIndex((previous) => Math.max(0, previous - 1))}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-[4px] border border-white/15 px-3 text-[11px] text-[#D5D0C5] transition-colors hover:border-white/30 disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ArrowLeft size={13} aria-hidden="true" /> Previous
                </button>
                {activeIndex < wizardGroups.length - 1 ? (
                  <button
                    type="button"
                    onClick={continueGroup}
                    className="inline-flex min-h-9 items-center gap-2 rounded-[4px] bg-[#EBC45D] px-4 text-[11px] font-semibold text-[#14130F] transition-colors hover:bg-[#F3D47B]"
                  >
                    Continue
                    <ArrowRight size={13} aria-hidden="true" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setCompleted(wizardGroups.map((item) => item.id))}
                    className="inline-flex min-h-9 items-center gap-2 rounded-[4px] bg-[#EBC45D] px-4 text-[11px] font-semibold text-[#14130F] transition-colors hover:bg-[#F3D47B]"
                  >
                    Complete configuration
                    <Check size={13} aria-hidden="true" />
                  </button>
                )}
              </div>
              <p className="mt-3 min-h-4 font-mono text-[9px] text-[#B6B1A4]" aria-live="polite">
                {completed.length === wizardGroups.length ? "Configuration preview complete." : "Selected values update the output preview immediately."}
              </p>
            </div>
          </div>

          <div className="min-w-0 space-y-3">
            <OutputPanel output={output} config={config} command={command} />
            <button
              type="button"
              onClick={copyCommand}
              className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-[4px] border border-border bg-background px-4 text-[12px] font-medium text-foreground transition-colors hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
            >
              {copied ? <Check size={14} className="text-brand-verified" /> : <Copy size={14} />}
              {copied ? "Command copied" : "Copy this command"}
            </button>
            <p className="text-center text-[10px] leading-relaxed text-muted">
              Want to see the actual program run? <a href="#real-run-title" className="inline-flex items-center gap-1 font-medium text-brand-primary hover:underline">Watch the CLI recording <ChevronRight size={11} /></a>
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
