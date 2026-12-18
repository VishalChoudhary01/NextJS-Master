"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronRight,
  Copy,
  FileCode2,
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
import {
  buildInstallCommand,
  deriveProjectOutput,
} from "@/data/cli-preview/derive-output";

function Field({ field, config, onChange, error }) {
  const value = config[field.id];

  if (field.type === "text") {
    return (
      <label className="block">
        <span className="sr-only">{field.label}</span>
        <input
          value={value ?? ""}
          onChange={(event) => onChange(field.id, event.target.value)}
          placeholder={field.placeholder}
          spellCheck={false}
          autoCapitalize="none"
          autoCorrect="off"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "project-name-error" : field.description ? "wizard-current-description" : undefined}
          className="h-10 w-full rounded-[4px] border border-white/15 bg-white/[0.035] px-3 font-mono text-[12px] text-[#F2F0E9] outline-none transition-colors placeholder:text-[#8F897C] focus:border-[#EBC45D] focus:ring-2 focus:ring-[#EBC45D]/15"
        />
        {error ? <span id="project-name-error" className="mt-2 block text-[10px] text-[#E7A394]" role="alert">{error}</span> : null}
      </label>
    );
  }

  if (field.type === "toggle") {
    return (
      <fieldset className="min-w-0" aria-describedby={field.description ? "wizard-current-description" : undefined}>
        <legend className="sr-only">{field.label}</legend>
        <div role="group" aria-label={field.label} className="flex items-center gap-1 rounded-[4px] border border-white/15 bg-white/[0.035] p-0.5">
          {[true, false].map((choice) => (
            <button
              key={String(choice)}
              type="button"
              aria-pressed={value === choice}
              onClick={() => onChange(field.id, choice)}
              className={
                "min-w-12 rounded-[3px] px-3 py-1.5 text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EBC45D] " +
                (value === choice
                  ? "bg-[#EBC45D] text-[#14130F]"
                  : "text-[#B6B1A4] hover:text-[#F2F0E9]")
              }
            >
              {choice ? "Yes" : "No"}
            </button>
          ))}
        </div>
      </fieldset>
    );
  }

  if (field.type === "select" || field.type === "multi") {
    const multi = field.type === "multi";
    const selected = Array.isArray(value) ? value : [];

    return (
      <fieldset className="min-w-0" aria-describedby={field.description ? "wizard-current-description" : undefined}>
        <legend className="sr-only">{field.label}</legend>
        <div className="mb-2 flex items-center justify-between gap-3">
          <span className="text-[10px] text-[#8F897C]">{multi ? "Select all that apply" : "Choose one option"}</span>
          {multi ? (
            <span className="shrink-0 font-mono text-[9px] tabular-nums text-[#EBC45D]">{selected.length} selected</span>
          ) : null}
        </div>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {field.options.map((option) => {
            const active = multi
              ? selected.includes(option.value)
              : value === option.value;

            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  if (!multi) {
                    onChange(field.id, option.value);
                    return;
                  }
                  onChange(
                    field.id,
                    active
                      ? selected.filter((item) => item !== option.value)
                      : [...selected, option.value],
                  );
                }}
                className={
                  "flex min-h-12 items-center justify-between gap-3 rounded-[4px] border px-3 py-2.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EBC45D] " +
                  (active
                    ? "border-[#EBC45D]/65 bg-[#EBC45D]/10 text-[#F2F0E9]"
                    : "border-white/10 bg-white/[0.025] text-[#B6B1A4] hover:border-white/25 hover:text-[#F2F0E9]")
                }
              >
                <span className="min-w-0 flex-1">
                  <span className="block text-[11px] font-medium">{option.label}</span>
                  {option.hint ? (
                    <span className="mt-0.5 block text-[10px] leading-relaxed text-[#8F897C]">{option.hint}</span>
                  ) : null}
                </span>
                {active ? (
                  <Check size={14} className="shrink-0 text-[#EBC45D]" aria-hidden="true" />
                ) : (
                  <span className="size-3.5 shrink-0 rounded-full border border-white/20" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>
      </fieldset>
    );
  }

  return null;
}

function FieldValue({ field, value }) {
  if (field.type === "toggle") return value ? "Yes" : "No";
  if (Array.isArray(value)) {
    if (!value.length) return "None selected";
    return value
      .map((item) => field.options?.find((option) => option.value === item)?.label || item)
      .join(", ");
  }
  return field.options?.find((option) => option.value === value)?.label || String(value ?? "");
}

function ProgressRail({ activeGroupIndex, completed, onSelect, prefersReducedMotion }) {
  return (
    <nav aria-label="Configuration groups" className="px-1">
      <div className="relative">
        <div className="absolute left-[10%] right-[10%] top-[15px] h-px bg-border" aria-hidden="true">
          <motion.div
            className="h-full origin-left bg-brand-primary"
            animate={{ scaleX: completed.length / wizardGroups.length }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
        <ol className="relative grid grid-cols-5 gap-1">
          {wizardGroups.map((group, index) => {
            const isComplete = completed.includes(group.id);
            const isActive = activeGroupIndex === index;
            const isAvailable = index <= activeGroupIndex || isComplete;

            return (
              <li key={group.id} className="min-w-0">
                <button
                  type="button"
                  disabled={!isAvailable}
                  onClick={() => onSelect(index)}
                  aria-current={isActive ? "step" : undefined}
                  aria-label={`${group.label}${isComplete ? ", completed" : isActive ? ", current group" : ""}`}
                  className="group flex w-full min-w-0 flex-col items-center gap-1.5 px-0.5 text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface disabled:cursor-not-allowed"
                >
                  <span
                    className={`relative isolate flex size-[31px] items-center justify-center overflow-hidden rounded-[4px] border bg-surface-raised text-[10px] font-semibold tabular-nums transition-colors sm:size-[35px] sm:text-[11px] ${
                      isActive
                        ? "border-brand-primary"
                        : isComplete
                          ? "border-brand-primary/45"
                          : "border-border"
                    }`}
                  >
                    {isActive ? (
                      <motion.span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-[2px] rounded-[2px] ring-1 ring-inset ring-brand-primary"
                        animate={{ opacity: prefersReducedMotion ? 0.18 : [0.16, 0.42, 0.16] }}
                        transition={
                          prefersReducedMotion
                            ? { duration: 0.2 }
                            : { duration: 2, ease: "easeInOut", repeat: Infinity }
                        }
                      />
                    ) : null}
                    <span className="relative z-10">
                      {isComplete ? <Check size={14} aria-hidden="true" /> : String(index + 1).padStart(2, "0")}
                    </span>
                  </span>
                  <span className={"max-w-full break-words text-[9px] leading-tight sm:text-[10px] " + (isActive ? "font-semibold text-foreground" : isComplete ? "font-medium text-brand-primary" : "font-medium text-muted")}>
                    {group.label}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}

function DependencyList({ label, items, prefersReducedMotion }) {
  const visibleItems = items.slice(0, 8);
  const remaining = Math.max(0, items.length - visibleItems.length);

  return (
    <div className="min-w-0">
      <div className="mb-2 flex items-center justify-between gap-3">
        <p className="text-[9px] font-semibold uppercase tracking-[0.1em] text-muted">{label}</p>
        <span className="font-mono text-[9px] tabular-nums text-muted">{items.length}</span>
      </div>
      {items.length ? (
        <div className="flex flex-wrap gap-1.5">
          <AnimatePresence initial={false}>
            {visibleItems.map((dependency) => (
              <motion.span
                key={dependency}
                layout
                initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -3 }}
                transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-full rounded-[3px] border border-border bg-background px-2 py-1 font-mono text-[9px] text-foreground"
              >
                {dependency}
              </motion.span>
            ))}
          </AnimatePresence>
          {remaining > 0 ? (
            <span className="px-1 py-1 font-mono text-[9px] text-muted">+{remaining} more</span>
          ) : null}
        </div>
      ) : (
        <p className="text-[10px] text-muted">None selected.</p>
      )}
    </div>
  );
}

function OutputPanel({ output, command, config, prefersReducedMotion }) {
  const files = output.files.slice(0, 10);
  const remaining = Math.max(0, output.files.length - files.length);

  return (
    <aside className="overflow-hidden rounded-[6px] border border-border bg-surface-raised" aria-label="Generated structure preview">
      <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
        <div>
          <p className="text-[12px] font-semibold text-foreground">Generated structure</p>
          <p className="mt-0.5 text-[10px] text-muted">Derived from the current selections</p>
        </div>
        <span className="rounded-[3px] border border-brand-primary/30 bg-brand-primary/8 px-2 py-1 font-mono text-[9px] uppercase tracking-wide text-brand-primary">Live preview</span>
      </div>

      <div className="grid grid-cols-3 divide-x divide-border border-b border-border">
        <div className="px-3 py-2.5 sm:px-4">
          <p className="font-mono text-[16px] font-semibold tabular-nums text-foreground">{output.files.length}</p>
          <p className="mt-0.5 text-[9px] uppercase tracking-[0.08em] text-muted">Files</p>
        </div>
        <div className="px-3 py-2.5 sm:px-4">
          <p className="font-mono text-[16px] font-semibold tabular-nums text-foreground">{output.dependencies.length}</p>
          <p className="mt-0.5 text-[9px] uppercase tracking-[0.08em] text-muted">Runtime</p>
        </div>
        <div className="px-3 py-2.5 sm:px-4">
          <p className="font-mono text-[16px] font-semibold tabular-nums text-foreground">{output.devDependencies.length}</p>
          <p className="mt-0.5 text-[9px] uppercase tracking-[0.08em] text-muted">Tooling</p>
        </div>
      </div>

      <div className="space-y-4 border-b border-border px-4 py-3">
        <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.1em] text-muted">
          <Package size={12} aria-hidden="true" /> Packages
        </p>
        <DependencyList label="Runtime dependencies" items={output.dependencies} prefersReducedMotion={prefersReducedMotion} />
        <DependencyList label="Development tools" items={output.devDependencies} prefersReducedMotion={prefersReducedMotion} />
      </div>

      <div className="px-4 py-3">
        <div className="mb-2 flex items-center justify-between gap-3">
          <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.1em] text-muted">
            <FolderTree size={12} aria-hidden="true" /> Key generated files
          </p>
          <span className="font-mono text-[9px] tabular-nums text-muted">{output.files.length} total</span>
        </div>
        <div className="space-y-1.5">
          <AnimatePresence initial={false}>
            {files.map((file) => (
              <motion.div
                key={file}
                layout
                initial={prefersReducedMotion ? false : { opacity: 0, y: 3 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -2 }}
                transition={{ duration: 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="flex min-w-0 items-center gap-2 font-mono text-[9px] leading-relaxed text-muted"
              >
                <FileCode2 size={11} className="shrink-0 text-brand-primary/70" aria-hidden="true" />
                <span className="min-w-0 overflow-x-auto whitespace-nowrap">{file}</span>
              </motion.div>
            ))}
          </AnimatePresence>
          {remaining > 0 ? <p className="pt-1 text-[10px] text-muted">and {remaining} more paths</p> : null}
        </div>
        <p className="mt-2 text-[9px] leading-relaxed text-muted">Representative paths only; routine scaffold files are not expanded here.</p>
      </div>

      <div className="border-t border-border bg-surface px-4 py-3">
        <p className="text-[9px] font-semibold uppercase tracking-[0.1em] text-muted">Local command</p>
        <code className="mt-1.5 block overflow-x-auto whitespace-nowrap font-mono text-[10px] text-foreground">{command}</code>
        <p className="mt-2 text-[10px] leading-relaxed text-muted">
          {config.packageManager
            ? `${config.packageManager} is selected for installing the generated app.`
            : "Choose a package manager in the Project group."} This browser preview does not run the command.
        </p>
      </div>
    </aside>
  );
}

function createInitialConfig() {
  return { ...wizardDefaults, projectName: "my-project" };
}

export function ConditionalGenerationSection() {
  const prefersReducedMotion = useReducedMotion();
  const [config, setConfig] = useState(createInitialConfig);
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [completedGroups, setCompletedGroups] = useState([]);
  const [copyStatus, setCopyStatus] = useState("idle");
  const [projectNameError, setProjectNameError] = useState("");

  const visibleSteps = useMemo(
    () =>
      wizardGroups.flatMap((group) =>
        group.fields
          .filter((field) => isFieldVisible(field, config))
          .map((field) => ({ ...field, groupId: group.id, groupLabel: group.label })),
      ),
    [config],
  );

  const safeStepIndex = Math.min(activeStepIndex, visibleSteps.length);
  const currentStep = visibleSteps[safeStepIndex];
  const activeGroupIndex = currentStep
    ? Math.max(0, wizardGroups.findIndex((group) => group.id === currentStep.groupId))
    : wizardGroups.length;
  const groupSteps = visibleSteps.filter((step) => step.groupId === currentStep?.groupId);
  const groupStepIndex = groupSteps.findIndex((step) => step.id === currentStep?.id) + 1;
  const completed = wizardGroups
    .filter((group) => completedGroups.includes(group.id))
    .map((group) => group.id);
  const output = useMemo(() => deriveProjectOutput(config), [config]);
  const command = useMemo(() => buildInstallCommand(config), [config]);
  const isComplete = safeStepIndex >= visibleSteps.length;

  function changeValue(key, value) {
    if (key === "projectName") {
      setProjectNameError("");
      setCopyStatus("idle");
    }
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

    const currentGroupIndex = wizardGroups.findIndex((group) => group.id === currentStep?.groupId);
    setCompletedGroups((previous) => previous.filter((id) => wizardGroups.findIndex((group) => group.id === id) < currentGroupIndex));
  }

  function completeCurrentGroup() {
    if (!currentStep) return;

    if (currentStep.id === "projectName") {
      const projectName = config.projectName || "";
      const valid =
        projectName.trim().length > 0 &&
        /^[a-z0-9][a-z0-9-_]*$/i.test(projectName);
      if (!valid) {
        setProjectNameError(
          config.projectName.trim()
            ? "Use letters, numbers, hyphens or underscores. Start with a letter or number."
            : "Project name is required.",
        );
        return;
      }
    }

    setProjectNameError("");
    const group = wizardGroups.find((item) => item.id === currentStep.groupId);
    const isLastQuestionInGroup = group.fields
      .filter((field) => isFieldVisible(field, config))
      .every((field) => {
        const fieldIndex = visibleSteps.findIndex((step) => step.id === field.id);
        return fieldIndex <= safeStepIndex;
      });

    if (isLastQuestionInGroup) {
      setCompletedGroups((previous) => previous.includes(group.id) ? previous : [...previous, group.id]);
    }

    if (safeStepIndex < visibleSteps.length - 1) {
      setActiveStepIndex((index) => index + 1);
    } else {
      const allGroupIds = wizardGroups.map((item) => item.id);
      setCompletedGroups(allGroupIds);
      setActiveStepIndex(visibleSteps.length);
    }
  }

  function selectGroup(index) {
    const group = wizardGroups[index];
    const firstIndex = visibleSteps.findIndex((step) => step.groupId === group.id);
    if (firstIndex >= 0 && index <= activeGroupIndex) {
      setActiveStepIndex(firstIndex);
    }
  }

  function resetPreview() {
    setConfig(createInitialConfig());
    setActiveStepIndex(0);
    setCompletedGroups([]);
    setProjectNameError("");
    setCopyStatus("idle");
  }

  async function copyCommand() {
    if (typeof navigator === "undefined" || !navigator.clipboard?.writeText) {
      setCopyStatus("failed");
      return;
    }

    try {
      await navigator.clipboard.writeText(command);
      setCopyStatus("copied");
      window.setTimeout(() => setCopyStatus("idle"), 1800);
    } catch {
      setCopyStatus("failed");
    }
  }

  return (
    <section
      id="explore-wizard"
      aria-labelledby="conditional-heading"
      className="scroll-mt-20 bg-surface py-14 sm:py-16 lg:py-20"
    >
      <Container>
        <div className="mx-auto mb-9 max-w-[700px] text-center">
          <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-brand-primary">Explore / Interactive configuration</p>
          <h2 id="conditional-heading" className="mt-3 text-[clamp(1.9rem,3.5vw,2.8rem)] font-semibold tracking-[-0.05em] text-foreground">
            Build your setup, one choice at a time.
          </h2>
          <p className="mt-3 text-[14px] leading-relaxed text-muted">
            Follow the same questions as the CLI. Move through the wizard and watch the dependency and file preview adapt as you choose.
          </p>
        </div>

        <ProgressRail
          activeGroupIndex={activeGroupIndex}
          completed={completed}
          onSelect={selectGroup}
          prefersReducedMotion={prefersReducedMotion}
        />

        <div className="mt-5 grid items-start gap-5 xl:grid-cols-[minmax(0,1.25fr)_minmax(360px,0.9fr)] xl:gap-6">
          <div className="min-w-0 overflow-hidden rounded-[6px] border border-[#49453B] bg-[#14130F] text-[#F2F0E9]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-5">
              <div className="flex items-center gap-2.5">
                <Terminal size={15} className="text-[#EBC45D]" aria-hidden="true" />
                <div>
                  <p className="text-[11px] font-semibold text-[#F2F0E9]">nextjs-master-setup</p>
                  <p className="mt-0.5 font-mono text-[9px] text-[#B6B1A4]">interactive preview · source v{generatorSnapshot.packageVersion}</p>
                </div>
              </div>
              <button type="button" onClick={resetPreview} className="inline-flex items-center gap-1.5 rounded-[3px] px-2 py-1 text-[10px] text-[#B6B1A4] transition-colors hover:bg-white/5 hover:text-[#F2F0E9]">
                <RotateCcw size={12} aria-hidden="true" /> Reset
              </button>
            </div>

            <div className="p-4 sm:p-5">
              <div className="flex min-w-0 items-center gap-2 overflow-hidden font-mono text-[10px] text-[#B6B1A4]">
                <span className="shrink-0 text-[#EBC45D]">$</span>
                <span className="shrink-0">npx nextjs-master-setup@latest</span>
                <span className="min-w-0 overflow-x-auto whitespace-nowrap text-[#F2F0E9]">{config.projectName || "my-project"}</span>
              </div>
              <p className="mt-2 text-[9px] text-[#8F897C]">The name is passed as a command argument, so the CLI skips its separate name prompt.</p>

              <div className="mt-5 flex items-center justify-between gap-3 border-y border-white/10 py-3">
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.13em] text-[#EBC45D]">{currentStep?.groupLabel || "Complete"}</p>
                  <p className="mt-1 text-[10px] text-[#B6B1A4]">
                    {currentStep ? `Step ${safeStepIndex + 1} of ${visibleSteps.length} · ${groupStepIndex} in this group` : "Configuration preview complete"}
                  </p>
                </div>
                <span className="font-mono text-[10px] tabular-nums text-[#B6B1A4]">{String(Math.min(safeStepIndex + (isComplete ? 0 : 1), visibleSteps.length)).padStart(2, "0")} / {String(visibleSteps.length).padStart(2, "0")}</span>
              </div>

              <AnimatePresence mode="wait" initial={false}>
                {currentStep ? (
                  <motion.div
                    key={currentStep.id}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -5 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="min-h-[255px] py-5"
                  >
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 font-mono text-[12px] text-[#EBC45D]">?</span>
                      <div className="min-w-0 flex-1">
                        <p id="wizard-current-question" aria-live="polite" className="text-[13px] font-semibold text-[#F2F0E9]">{currentStep.label}</p>
                        {currentStep.description ? <p id="wizard-current-description" className="mt-1 text-[10px] leading-relaxed text-[#B6B1A4]">{currentStep.description}</p> : null}
                      </div>
                    </div>
                    <div className="mt-5">
                      <Field
                        field={currentStep}
                        config={config}
                        onChange={changeValue}
                        error={currentStep.id === "projectName" ? projectNameError : ""}
                      />
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="complete"
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex min-h-[255px] flex-col items-center justify-center py-8 text-center"
                  >
                    <span className="flex size-11 items-center justify-center rounded-[4px] border border-[#EBC45D]/40 bg-[#EBC45D]/10 text-[#EBC45D]"><Check size={19} /></span>
                    <h3 className="mt-4 text-[15px] font-semibold text-[#F2F0E9]">Configuration preview complete</h3>
                    <p className="mt-2 max-w-[360px] text-[11px] leading-relaxed text-[#B6B1A4]">Your choices are reflected in the dependency and generated-file preview. Run the command locally to create the actual project.</p>
                    <button type="button" onClick={resetPreview} className="mt-5 inline-flex items-center gap-2 rounded-[4px] border border-white/15 px-3 py-2 text-[11px] text-[#F2F0E9] transition-colors hover:border-[#EBC45D]/50"><RotateCcw size={12} /> Start again</button>
                  </motion.div>
                )}
              </AnimatePresence>

              {currentStep ? (
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                  <button
                    type="button"
                    disabled={safeStepIndex === 0}
                    onClick={() => setActiveStepIndex((index) => Math.max(0, index - 1))}
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-[4px] border border-white/15 px-3 text-[11px] text-[#D5D0C5] transition-colors hover:border-white/30 disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <ArrowLeft size={13} aria-hidden="true" /> Previous
                  </button>
                  <button
                    type="button"
                    onClick={completeCurrentGroup}
                    className="inline-flex min-h-9 items-center gap-2 rounded-[4px] bg-[#EBC45D] px-4 text-[11px] font-semibold text-[#14130F] transition-colors hover:bg-[#F3D47B]"
                  >
                    {safeStepIndex === visibleSteps.length - 1 ? "Finish preview" : "Confirm & continue"}
                    <ArrowRight size={13} aria-hidden="true" />
                  </button>
                </div>
              ) : null}

              <div className="mt-4 border-t border-white/10 pt-3">
                <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#8F897C]">Recent answers</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {visibleSteps
                    .filter((step) => {
                      const index = visibleSteps.findIndex((item) => item.id === step.id);
                      return index < safeStepIndex;
                    })
                    .slice(-3)
                    .map((step) => (
                      <span key={step.id} className="inline-flex max-w-full items-center gap-1.5 rounded-[3px] border border-white/10 px-2 py-1 font-mono text-[9px] text-[#B6B1A4]">
                        <Check size={10} className="shrink-0 text-[#EBC45D]" />
                        <span className="max-w-[190px] truncate">{step.label}: <FieldValue field={step} value={config[step.id]} /></span>
                      </span>
                    ))}
                  {!safeStepIndex ? <span className="text-[10px] text-[#8F897C]">Your confirmed choices will appear here.</span> : null}
                </div>
              </div>

              <p className="mt-3 min-h-4 font-mono text-[9px] text-[#B6B1A4]" aria-live="polite">
                {isComplete ? "Preview finished. Nothing was executed in the browser." : "Choose an answer, then confirm to move to the next prompt."}
              </p>
            </div>
          </div>

          <div className="min-w-0 space-y-3">
            <OutputPanel output={output} command={command} config={config} />
            <button
              type="button"
              onClick={copyCommand}
              className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-[4px] border border-border bg-background px-4 text-[12px] font-medium text-foreground transition-colors hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
            >
              {copyStatus === "copied" ? <Check size={14} className="text-brand-verified" /> : <Copy size={14} />}
              <span aria-live="polite">
                {copyStatus === "copied" ? "Command copied" : copyStatus === "failed" ? "Copy failed — select the command above" : "Copy this command"}
              </span>
            </button>
            <p className="text-center text-[10px] leading-relaxed text-muted">
              See the actual CLI process in the <a href="#real-run-title" className="inline-flex items-center gap-1 font-medium text-brand-primary hover:underline">real recording <ChevronRight size={11} aria-hidden="true" /></a>.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
