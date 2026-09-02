/* ── Categories data — §61, §62 ──────────────────────────── */

export const categories = [
  {
    label: "Build",
    accent: "brand-primary",
    items: ["JavaScript", "TypeScript", "Tailwind CSS v4", "Global CSS"],
  },
  {
    label: "State",
    accent: "brand-decision",
    items: ["Redux Toolkit", "Zustand", "TanStack React Query"],
  },
  {
    label: "Experience",
    accent: "brand-verified",
    items: ["Motion", "Lenis", "Theme"],
  },
  {
    label: "Forms",
    accent: "brand-primary",
    items: ["React Hook Form", "Zod"],
  },
  {
    label: "UI",
    accent: "brand-decision",
    items: ["shadcn/ui", "React Icons", "Lucide React"],
  },
];

/* ── Accent styles (dark-mode safe) ──────────────────────── */

export const accentMap = {
  "brand-primary": {
    dot: "bg-brand-primary",
    number: "text-brand-primary",
    border: "border-border",
    hoverBorder: "border-brand-primary/30 dark:border-brand-primary/25",
  },
  "brand-decision": {
    dot: "bg-brand-decision",
    number: "text-brand-decision",
    border: "border-border",
    hoverBorder: "border-brand-decision/30 dark:border-brand-decision/25",
  },
  "brand-verified": {
    dot: "bg-brand-verified",
    number: "text-brand-verified",
    border: "border-border",
    hoverBorder: "border-brand-verified/30 dark:border-brand-verified/25",
  },
};
