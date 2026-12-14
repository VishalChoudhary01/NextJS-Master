"use client";

import { Globe2, PanelsTopLeft, LayoutDashboard } from "lucide-react";

const icons = {
  landing: PanelsTopLeft,
  website: Globe2,
  dashboard: LayoutDashboard,
};

export function ExampleCard({ example, isActive, onSelect }) {
  const Icon = icons[example.id];

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={isActive}
      className={
        "group relative flex min-h-[76px] w-full items-center gap-3 border-t px-1 py-4 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-inset sm:min-h-[88px] sm:px-4 " +
        (isActive
          ? "border-brand-primary text-foreground"
          : "border-border/60 text-muted hover:text-foreground")
      }
    >
      <span
        className={
          "flex size-9 shrink-0 items-center justify-center rounded-[4px] border transition-colors duration-200 " +
          (isActive
            ? "border-brand-primary/35 bg-brand-primary/[0.07] text-brand-primary"
            : "border-border/70 bg-surface text-muted group-hover:border-border")
        }
        aria-hidden="true"
      >
        <Icon size={17} strokeWidth={1.8} />
      </span>

      <span className="min-w-0 flex-1">
        <span className="block text-[12px] font-semibold text-foreground sm:text-[13px]">
          {example.label}
        </span>
        <span className="mt-1 block text-[10px] text-muted">
          {example.type}
        </span>
      </span>

      <span
        className={"size-1.5 shrink-0 rounded-full transition-colors " + (isActive ? "bg-brand-primary" : "bg-transparent")}
        aria-hidden="true"
      />
    </button>
  );
}
