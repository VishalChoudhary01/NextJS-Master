import {
  Boxes,
  GitBranch,
  Import,
  Plug,
  AppWindow,
  ShieldCheck,
  FileCode,
} from "lucide-react";

/* ── Data — §67 ──────────────────────────────────────────── */

export const pipelineSteps = [
  { icon: FileCode, label: "Generate", note: "Create project output" },
  { icon: Boxes, label: "Dependencies", note: "All packages installed" },
  { icon: GitBranch, label: "Architecture", note: "Structure follows decisions" },
  { icon: Import, label: "Imports", note: "No unused or missing imports" },
  { icon: Plug, label: "Integrations", note: "Providers wired correctly" },
  { icon: AppWindow, label: "Application", note: "Entry points configured" },
  { icon: ShieldCheck, label: "Validation", note: "Type-check and lint pass" },
];
