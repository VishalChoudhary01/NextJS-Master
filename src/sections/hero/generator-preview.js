"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  getWizardFieldDefault,
  isFieldVisible,
  wizardGroups,
  generatorSnapshot,
} from "@/data/cli-preview/wizard-schema";

function getAnswerLabel(field, value) {
  if (field.type === "toggle") return value ? "Yes" : "No";
  if (field.type === "text") return value;
  if (field.type === "multi") {
    if (!value?.length) return "None selected";
    return value
      .map((item) => field.options.find((option) => option.value === item)?.label || item)
      .join(", ");
  }
  return field.options?.find((option) => option.value === value)?.label || value;
}

function OptionMarker({ selected, multi = false }) {
  return (
    <span
      aria-hidden="true"
      className={
        "inline-flex size-[17px] shrink-0 items-center justify-center border text-[10px] leading-none " +
        (multi ? "rounded-[2px]" : "rounded-full") +
        (selected
          ? " border-[#EBC45D] bg-[#EBC45D] font-bold text-[#14130F]"
          : " border-white/35 text-transparent")
      }
    >
      {selected ? "✓" : ""}
    </span>
  );
}

export function GeneratorPreview({ prefersReduced }) {
  const [config, setConfig] = useState({});
  const [answered, setAnswered] = useState({});
  const [multiDraft, setMultiDraft] = useState({});
  const [textDrafts, setTextDrafts] = useState({});

  const visibleFields = useMemo(
    () =>
      wizardGroups.flatMap((group) =>
        group.fields
          .filter((field) => isFieldVisible(field, config))
          .map((field) => ({ ...field, groupId: group.id }))
      ),
    [config]
  );

  const currentField = visibleFields.find((field) => !answered[field.id]) || null;
  const currentIndex = currentField ? visibleFields.indexOf(currentField) : visibleFields.length;
  const currentGroupIndex = currentField
    ? wizardGroups.findIndex((group) => group.id === currentField.groupId)
    : wizardGroups.length;

  const groupProgress = wizardGroups.map((group, index) => {
    const applicableFields = group.fields.filter((field) => isFieldVisible(field, config));
    const complete =
      applicableFields.length > 0 &&
      applicableFields.every((field) => answered[field.id]);
    return {
      ...group,
      index,
      complete,
      active: index === currentGroupIndex,
      completedCount: applicableFields.filter((field) => answered[field.id]).length,
      totalCount: applicableFields.length,
    };
  });

  const history = visibleFields
    .slice(0, currentIndex)
    .filter((field) => answered[field.id])
    .slice(-3);

  function recordAnswer(field, value) {
    setConfig((previous) => ({ ...previous, [field.id]: value }));
    setAnswered((previous) => ({ ...previous, [field.id]: true }));
  }

  function goBack() {
    if (currentIndex <= 0) return;
    const previousField = visibleFields[currentIndex - 1];
    setAnswered((previous) => ({ ...previous, [previousField.id]: false }));
  }

  function restart() {
    setConfig({});
    setAnswered({});
    setMultiDraft({});
    setTextDrafts({});
  }

  function continueText() {
    const value = (textDrafts[currentField.id] ?? config[currentField.id] ?? "").trim();
    if (!value) return;
    recordAnswer(currentField, value);
  }

  function continueMulti() {
    recordAnswer(
      currentField,
      multiDraft[currentField.id] ?? config[currentField.id] ?? getWizardFieldDefault(currentField, config) ?? []
    );
  }

  function toggleMulti(value) {
    const selected = multiDraft[currentField.id] ?? config[currentField.id] ?? getWizardFieldDefault(currentField, config) ?? [];
    const next = selected.includes(value)
      ? selected.filter((item) => item !== value)
      : [...selected, value];
    setMultiDraft((previous) => ({ ...previous, [currentField.id]: next }));
  }

  const currentValue = currentField
    ? config[currentField.id] ?? getWizardFieldDefault(currentField, config)
    : undefined;
  const multiValue = currentField
    ? multiDraft[currentField.id] ?? currentValue ?? []
    : [];

  return (
    <div className="relative w-full min-w-0">
      <div id="hero-terminal" className="hero-terminal">
        <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-[#1C1B17] px-4 py-3 sm:px-5">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex items-center gap-[5px]" aria-hidden="true">
              <i className="size-2 rounded-full bg-[#9E6257]" />
              <i className="size-2 rounded-full bg-[#B18A43]" />
              <i className="size-2 rounded-full bg-[#63866A]" />
            </span>
            <span className="truncate font-mono text-[11px] font-medium text-[#F2F0E9] sm:text-[12px]">
              nextjs-master-setup
            </span>
          </div>
          <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.1em] text-[#B6B1A4]">
            CLI preview · v{generatorSnapshot.packageVersion}
          </span>
        </div>

        <div className="border-b border-white/10 bg-[#14130F] px-4 py-4 sm:px-5">
          <div className="font-mono text-[11px] leading-relaxed text-[#D8D3C9] sm:text-[12px]">
            <span className="mr-2 text-[#EBC45D]">$</span>
            npx nextjs-master-setup@latest
          </div>

          <div className="mt-4 flex items-center gap-2 overflow-x-auto pb-1">
            {groupProgress.map((group, index) => (
              <div key={group.id} className="flex min-w-max flex-1 items-center gap-2">
                <div
                  className="flex min-w-0 items-center gap-1.5"
                  aria-current={group.active ? "step" : undefined}
                >
                  <span
                    className={
                      "inline-flex size-[19px] shrink-0 items-center justify-center rounded-full border font-mono text-[9px] " +
                      (group.complete
                        ? "border-[#EBC45D] bg-[#EBC45D] text-[#14130F]"
                        : group.active
                          ? "border-[#EBC45D] text-[#EBC45D]"
                          : "border-white/25 text-[#8F8B82]")
                    }
                  >
                    {group.complete ? "✓" : String(index + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={
                      "text-[9px] sm:text-[10px] " +
                      (group.active ? "font-semibold text-[#F2F0E9]" : group.complete ? "text-[#EBC45D]" : "text-[#8F8B82]")
                    }
                  >
                    {group.label}
                  </span>
                </div>
                {index < groupProgress.length - 1 ? (
                  <span className="h-px min-w-3 flex-1 bg-white/15">
                    <span
                      className="block h-px bg-[#EBC45D] transition-[width] duration-300"
                      style={{ width: group.complete ? "100%" : "0%" }}
                    />
                  </span>
                ) : null}
              </div>
            ))}
          </div>
        </div>

        <div className="min-h-[330px] bg-[#14130F] px-4 py-4 sm:min-h-[365px] sm:px-5 sm:py-5">
          <div className="mb-4 flex items-center justify-between gap-3">
            <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#8F8B82]">
              {currentField
                ? `Prompt ${String(currentIndex + 1).padStart(2, "0")} / ${String(visibleFields.length).padStart(2, "0")}`
                : "Walkthrough complete"}
            </span>
            <span className="font-mono text-[9px] text-[#8F8B82]">
              {currentField
                ? `${groupProgress[currentGroupIndex]?.completedCount || 0} / ${groupProgress[currentGroupIndex]?.totalCount || 0} in ${groupProgress[currentGroupIndex]?.label}`
                : "All applicable prompts answered"}
            </span>
          </div>

          {history.length ? (
            <div className="mb-4 space-y-2 border-l border-white/10 pl-3">
              {history.map((field) => (
                <div key={field.id} className="min-w-0 font-mono text-[10px] leading-relaxed sm:text-[11px]">
                  <p className="truncate text-[#8F8B82]">{field.label}</p>
                  <p className="truncate text-[#BEB9AE]">
                    <span className="mr-2 text-[#EBC45D]">›</span>
                    {getAnswerLabel(field, config[field.id])}
                  </p>
                </div>
              ))}
            </div>
          ) : null}

          <AnimatePresence mode="wait" initial={false}>
            {currentField ? (
              <motion.div
                key={currentField.id}
                initial={prefersReduced ? false : { opacity: 0, y: 7 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -5 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                aria-live="polite"
              >
                <p className="font-mono text-[12px] leading-relaxed text-[#F2F0E9] sm:text-[13px]">
                  <span className="mr-2 text-[#EBC45D]">?</span>
                  {currentField.label}
                </p>

                {currentField.description ? (
                  <p className="mt-1 pl-5 text-[10px] leading-relaxed text-[#8F8B82]">
                    {currentField.description}
                  </p>
                ) : null}

                {currentField.type === "text" ? (
                  <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <input
                      autoFocus={false}
                      value={textDrafts[currentField.id] ?? config[currentField.id] ?? ""}
                      onChange={(event) =>
                        setTextDrafts((previous) => ({
                          ...previous,
                          [currentField.id]: event.target.value,
                        }))
                      }
                      onKeyDown={(event) => {
                        if (event.key === "Enter") continueText();
                      }}
                      placeholder={currentField.placeholder}
                      aria-label={currentField.label}
                      className="min-w-0 flex-1 border-b border-white/25 bg-transparent px-1 py-2 font-mono text-[12px] text-[#F2F0E9] outline-none placeholder:text-[#77736A] focus:border-[#EBC45D]"
                    />
                    <button
                      type="button"
                      onClick={continueText}
                      disabled={!(textDrafts[currentField.id] ?? config[currentField.id] ?? "").trim()}
                      className="inline-flex h-9 items-center justify-center border border-[#EBC45D]/60 px-4 font-mono text-[10px] font-semibold text-[#EBC45D] transition-colors hover:bg-[#EBC45D] hover:text-[#14130F] disabled:cursor-not-allowed disabled:opacity-35"
                    >
                      Continue <span className="ml-2" aria-hidden="true">→</span>
                    </button>
                  </div>
                ) : null}

                {currentField.type === "select" || currentField.type === "toggle" ? (
                  <div className="mt-3 grid gap-1 sm:grid-cols-2">
                    {(currentField.type === "toggle"
                      ? [
                          { value: true, label: "Yes", hint: "Include this capability" },
                          { value: false, label: "No", hint: "Leave it out" },
                        ]
                      : currentField.options
                    ).map((option, index) => {
                      const selected =
                        currentField.type === "toggle"
                          ? currentValue === option.value
                          : config[currentField.id] === option.value;
                      const isDefault = !answered[currentField.id] && selected;
                      return (
                        <button
                          key={String(option.value)}
                          type="button"
                          onClick={() => recordAnswer(currentField, option.value)}
                          aria-pressed={selected}
                          className={
                            "group flex min-w-0 items-start gap-2.5 border px-3 py-2.5 text-left font-mono transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EBC45D] " +
                            (selected
                              ? "border-[#EBC45D]/65 bg-[#EBC45D]/[0.08] text-[#F2F0E9]"
                              : "border-white/10 text-[#B6B1A4] hover:border-white/30 hover:bg-white/[0.025] hover:text-[#F2F0E9]")
                          }
                        >
                          <span className="pt-[1px] text-[10px] text-[#EBC45D]">{index + 1}.</span>
                          <span className="min-w-0 flex-1">
                            <span className="flex items-center gap-2 text-[11px]">
                              <OptionMarker selected={selected} />
                              <span>{option.label}</span>
                              {isDefault ? (
                                <span className="text-[8px] uppercase tracking-[0.1em] text-[#8F8B82]">default</span>
                              ) : null}
                            </span>
                            {option.hint ? (
                              <span className="mt-1 block pl-[25px] text-[9px] leading-relaxed text-[#8F8B82]">
                                {option.hint}
                              </span>
                            ) : null}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                ) : null}

                {currentField.type === "multi" ? (
                  <>
                    <div className="mt-3 grid gap-1 sm:grid-cols-2">
                      {currentField.options.map((option) => {
                        const selected = multiValue.includes(option.value);
                        return (
                          <button
                            key={option.value}
                            type="button"
                            onClick={() => toggleMulti(option.value)}
                            aria-pressed={selected}
                            className={
                              "flex min-w-0 items-center gap-2.5 border px-3 py-2.5 text-left font-mono text-[11px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EBC45D] " +
                              (selected
                                ? "border-[#EBC45D]/65 bg-[#EBC45D]/[0.08] text-[#F2F0E9]"
                                : "border-white/10 text-[#B6B1A4] hover:border-white/30 hover:text-[#F2F0E9]")
                            }
                          >
                            <OptionMarker selected={selected} multi />
                            <span className="truncate">{option.label}</span>
                          </button>
                        );
                      })}
                    </div>
                    <div className="mt-3 flex items-center justify-between gap-3">
                      <span className="font-mono text-[9px] text-[#8F8B82]">
                        {multiValue.length} selected · choose none or several
                      </span>
                      <button
                        type="button"
                        onClick={continueMulti}
                        className="inline-flex h-9 items-center border border-[#EBC45D]/60 px-4 font-mono text-[10px] font-semibold text-[#EBC45D] transition-colors hover:bg-[#EBC45D] hover:text-[#14130F]"
                      >
                        Continue <span className="ml-2" aria-hidden="true">→</span>
                      </button>
                    </div>
                  </>
                ) : null}
              </motion.div>
            ) : (
              <motion.div
                key="complete"
                initial={prefersReduced ? false : { opacity: 0, y: 7 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex min-h-[220px] flex-col items-start justify-center"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#EBC45D]">
                  Configuration choices recorded
                </span>
                <p className="mt-3 max-w-[460px] text-[13px] leading-[1.75] text-[#F2F0E9]">
                  You have reached the end of the browser walkthrough. The actual CLI now uses these choices to prepare the project, install dependencies and run its validation pipeline.
                </p>
                <p className="mt-3 font-mono text-[10px] text-[#8F8B82]">
                  This preview does not create files or run installation/build commands.
                </p>
                <button
                  type="button"
                  onClick={restart}
                  className="mt-5 inline-flex h-9 items-center border border-[#EBC45D]/60 px-4 font-mono text-[10px] font-semibold text-[#EBC45D] transition-colors hover:bg-[#EBC45D] hover:text-[#14130F]"
                >
                  Restart walkthrough <span className="ml-2" aria-hidden="true">↻</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#1C1B17] px-4 py-3 sm:px-5">
          <span className="font-mono text-[9px] text-[#8F8B82]">
            {currentField ? "Interactive preview · no commands executed" : "End of preview"}
          </span>
          <div className="flex items-center gap-2">
            {currentField ? (
              <button
                type="button"
                onClick={goBack}
                disabled={currentIndex === 0}
                className="inline-flex h-8 items-center px-3 font-mono text-[10px] text-[#B6B1A4] transition-colors hover:text-[#F2F0E9] disabled:cursor-not-allowed disabled:opacity-30"
              >
                <span className="mr-1" aria-hidden="true">←</span> Back
              </button>
            ) : null}
            <button
              type="button"
              onClick={restart}
              className="inline-flex h-8 items-center px-3 font-mono text-[10px] text-[#B6B1A4] transition-colors hover:text-[#EBC45D]"
            >
              Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
