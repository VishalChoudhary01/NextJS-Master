import { Check } from "lucide-react";

/* ── Consequence list ────────────────────────────────────── */

export function ConsequenceList({ items, active }) {
  return (
    <ul className="flex flex-col" role="list">
      {items.map((text) => (
        <li key={text} className="flex items-center gap-3 py-2">
          <Check
            size={14}
            strokeWidth={2.5}
            className={`shrink-0 ${
              active ? "text-brand-verified" : "text-border"
            }`}
            aria-hidden="true"
          />
          <span
            className={`text-[14px] ${
              active ? "font-medium text-foreground" : "text-muted/60"
            }`}
          >
            {text}
          </span>
        </li>
      ))}
    </ul>
  );
}
