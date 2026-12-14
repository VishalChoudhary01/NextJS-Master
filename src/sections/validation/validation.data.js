import {
  AppWindow,
  Boxes,
  FileCode,
  ShieldCheck,
} from "lucide-react";

export const pipelineSteps = [
  {
    icon: FileCode,
    label: "Generate inside a staging directory",
    note: "The CLI scaffolds Next.js and writes the selected architecture in a temporary workspace, not the requested destination.",
  },
  {
    icon: Boxes,
    label: "Install and verify selected packages",
    note: "The chosen package manager installs the manifest. The CLI then checks that each selected dependency is present.",
  },
  {
    icon: ShieldCheck,
    label: "Check generated-project integrity",
    note: "Required files, disabled output paths, declared import packages, local aliases and selected configuration are checked.",
  },
  {
    icon: AppWindow,
    label: "Build and run the applicable checks",
    note: "A Next.js production build always runs. TypeScript and the selected code-quality tool are conditional.",
  },
];

export const conditionalChecks = [
  {
    label: "TypeScript",
    condition: "TypeScript projects only",
    detail: "Runs tsc --noEmit after the production build.",
  },
  {
    label: "ESLint",
    condition: "When ESLint is selected",
    detail: "Runs the generated project's lint script.",
  },
  {
    label: "Biome",
    condition: "When Biome is selected",
    detail: "Applies Biome fixes, then runs the generated project's lint script.",
  },
  {
    label: "No lint tool",
    condition: "When code quality is set to None",
    detail: "No ESLint or Biome command is added to the validation run.",
  },
];

export const promotionStep = {
  label: "Promote the validated project",
  note: "Only after every applicable check succeeds does the CLI move the staged project to the requested destination.",
};
