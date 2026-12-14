import {
  ClipboardList,
  FolderTree,
  ShieldCheck,
} from "lucide-react";

export const workflow = [
  {
    id: "define",
    number: "01",
    category: "INPUT",
    icon: ClipboardList,
    label: "Define the project",
    detail:
      "Choose the project type, language, package manager, styling, code-quality path and capabilities before generation begins.",
  },
  {
    id: "generate",
    number: "02",
    category: "GENERATION",
    icon: FolderTree,
    label: "Generate in staging",
    detail:
      "The CLI prepares a clean Next.js scaffold, writes only the selected architecture, then installs the matching dependencies in a staging folder.",
  },
  {
    id: "validate",
    number: "03",
    category: "VERIFICATION",
    icon: ShieldCheck,
    label: "Validate and promote",
    detail:
      "It checks generated files and imports, runs the build and selected optional checks, then moves the project to its destination only after validation succeeds.",
  },
];
