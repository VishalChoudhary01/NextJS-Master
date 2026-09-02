"use client";

import { Check } from "lucide-react";

/* ── Pipeline step node ──────────────────────────────────── */

/**
 * A single step node in the pipeline.
 * Visual state is derived entirely from `status`: "completed" | "active" | "upcoming".
 */
export function PipelineNode({ step, size = "md" }) {
  const { index, label, note, status } = step;

  const sizeMap = {
    sm: { box: "size-9", num: "text-[10px]", label: "text-[12px]", note: "text-[10px]" },
    md: { box: "size-10", num: "text-[11px]", label: "text-[13px]", note: "text-[11px]" },
  };
  const s = sizeMap[size] || sizeMap.md;

  /* ── Node chrome classes by status ─────────────────── */
  const boxClasses = {
    completed: [
      "border-border-strong bg-surface-raised text-foreground",
      "shadow-[0_0_0_1px_var(--border)]",
    ].join(" "),
    active: [
      "border-border bg-surface-raised text-foreground",
    ].join(" "),
    upcoming: [
      "border-border bg-surface-raised text-muted/50",
    ].join(" "),
  };

  const labelClasses = {
    completed: "text-foreground",
    active: "text-foreground",
    upcoming: "text-muted/50",
  };

  const noteClasses = {
    completed: "text-muted/60",
    active: "text-muted/60",
    upcoming: "text-muted/40",
  };

  return (
    <div className="flex flex-col items-center gap-2">
      {/* Numbered box — transition-all covers border, bg, shadow */}
      <div
        className={`flex ${s.box} items-center justify-center rounded border transition-all duration-400 ${boxClasses[status]}`}
      >
        {status === "completed" ? (
          <Check size={size === "sm" ? 12 : 14} strokeWidth={2.5} className="text-foreground transition-colors duration-300" />
        ) : (
          <span className={`${s.num} font-bold tabular-nums transition-colors duration-300`}>
            {String(index + 1).padStart(2, "0")}
          </span>
        )}
      </div>

      {/* Label + note — smooth text color transition */}
      <div className="text-center">
        <p className={`${s.label} font-semibold leading-tight transition-colors duration-300 ${labelClasses[status]}`}>
          {label}
        </p>
        <p className={`${s.note} mt-0.5 leading-tight transition-colors duration-300 ${noteClasses[status]}`}>
          {note}
        </p>
      </div>
    </div>
  );
}
