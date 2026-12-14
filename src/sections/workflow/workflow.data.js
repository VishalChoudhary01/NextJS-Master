import {
  PanelsTopLeft,
  Code2,
  SlidersHorizontal,
  FolderTree,
  Layers,
  ShieldCheck,
  Rocket,
} from "lucide-react";

export const workflow = [
  { id: "project", number: "01", icon: PanelsTopLeft, label: "Choose a project", detail: "Landing page, website or dashboard." },
  { id: "foundation", number: "02", icon: Code2, label: "Set the foundation", detail: "Language, package manager, styling and quality." },
  { id: "capabilities", number: "03", icon: SlidersHorizontal, label: "Select capabilities", detail: "Add only the tools your project needs." },
  { id: "structure", number: "04", icon: FolderTree, label: "Shape the structure", detail: "Choose sections, pages or dashboard features." },
  { id: "generate", number: "05", icon: Layers, label: "Generate", detail: "Write the selected architecture in staging." },
  { id: "validate", number: "06", icon: ShieldCheck, label: "Validate", detail: "Check generated files, imports and build." },
  { id: "start", number: "07", icon: Rocket, label: "Start building", detail: "Use the validated project locally." },
];

export const mobileGroups = workflow.map((step) => ({
  label: step.number,
  steps: [step],
}));
