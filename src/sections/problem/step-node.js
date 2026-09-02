/* ── Single step node ────────────────────────────────────── */

export function StepNode({ step, index, size = "md" }) {
  const sizeClasses = {
    sm: "text-[12px]",
    md: "text-[13px]",
    lg: "text-[13px]",
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className={`flex size-10 items-center justify-center rounded border border-border bg-surface-raised text-[11px] font-bold tabular-nums text-muted ${
          size === "sm" ? "size-9 text-[10px]" : ""
        }`}
      >
        {String(index + 1).padStart(2, "0")}
      </div>
      <div className="text-center">
        <p className={`${sizeClasses[size]} font-semibold text-foreground`}>
          {step.label}
        </p>
        <p
          className={`mt-0.5 text-muted/60 ${
            size === "sm" ? "text-[10px]" : "text-[11px]"
          }`}
        >
          {step.note}
        </p>
      </div>
    </div>
  );
}
