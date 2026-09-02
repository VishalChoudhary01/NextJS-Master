/* -- Component --------------------------------------------- */

export function WorkflowStep({ step, isLast = false, showConnector = true, iconSize = 14, className = "" }) {
  const Icon = step.icon;

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className="flex flex-col items-center">
        <div
          className={`flex size-8 shrink-0 items-center justify-center rounded-lg ${
            step.type === "intent"
              ? "bg-brand-primary/15 text-brand-primary"
              : step.type === "choice"
                ? "bg-brand-decision/10 text-brand-decision"
                : step.type === "action"
                  ? "bg-brand-verified/10 text-brand-verified"
                  : "bg-brand-verified text-white"
          }`}
        >
          <Icon size={iconSize} strokeWidth={1.8} />
        </div>
        {showConnector && !isLast && (
          <div className="w-px flex-1 bg-border/40" style={{ minHeight: "16px" }} />
        )}
      </div>
      <span
        className={`text-[15px] ${
          step.type === "intent"
            ? "font-semibold text-foreground italic"
            : step.type === "result"
              ? "font-semibold text-foreground"
              : "font-medium text-muted"
        }`}
      >
        {step.label}
      </span>
    </div>
  );
}
