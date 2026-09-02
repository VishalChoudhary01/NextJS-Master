import {
  Lightbulb,
  Code2,
  Palette,
  Zap,
  Palette as PaletteIcon,
  Layers,
  Wand2,
  ShieldCheck,
  Rocket,
} from "lucide-react";

/* -- Data -------------------------------------------------- */

export const workflow = [
  { icon: Lightbulb, label: "I need a landing page.", color: "brand-primary", type: "intent" },
  { icon: Code2, label: "TypeScript", color: "brand-primary", type: "choice" },
  { icon: Palette, label: "Tailwind CSS v4", color: "brand-primary", type: "choice" },
  { icon: Zap, label: "Motion", color: "brand-decision", type: "choice" },
  { icon: PaletteIcon, label: "Theme", color: "brand-decision", type: "choice" },
  { icon: Layers, label: "shadcn Button + Card", color: "brand-decision", type: "choice" },
  { icon: Wand2, label: "Generate", color: "brand-verified", type: "action" },
  { icon: ShieldCheck, label: "Validate", color: "brand-verified", type: "action" },
  { icon: Rocket, label: "Start building.", color: "brand-verified", type: "result" },
];

/* ── Mobile groups — §73 ─────────────────────────────────── */

export const mobileGroups = [
  {
    label: "PROJECT",
    steps: [workflow[0]],
  },
  {
    label: "STACK",
    steps: workflow.slice(1, 3),
  },
  {
    label: "EXPERIENCE",
    steps: workflow.slice(3, 5),
  },
  {
    label: "UI",
    steps: [workflow[5]],
  },
  {
    label: "ACTION",
    steps: workflow.slice(6, 8),
  },
  {
    label: "RESULT",
    steps: [workflow[8]],
  },
];
