import { Check } from "lucide-react";
import { ConsequenceList } from "./consequence-list";

/* ── Branch card — §55-57 ────────────────────────────────── */

export function BranchCard({ branch, isActive }) {
  return (
    <div
      className={`rounded-lg border p-6 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isActive
          ? "border-brand-primary/25 bg-brand-primary/[0.03] opacity-100"
          : "border-border/50 bg-transparent opacity-50"
      }`}
    >
      <div className="mb-4 flex items-center gap-3">
        <span
          className={`flex size-8 items-center justify-center rounded transition-colors duration-250 ${
            isActive
              ? "bg-brand-primary text-brand-primary-foreground"
              : "bg-surface text-muted"
          }`}
        >
          <Check size={16} strokeWidth={2.5} />
        </span>
        <div>
          <p className="text-[15px] font-bold text-foreground">
            {branch.label}
          </p>
          <p className="text-[12px] text-muted">
            {branch.subtitle}
          </p>
        </div>
      </div>
      <ConsequenceList
        items={branch.consequences}
        active={isActive}
      />
    </div>
  );
}
