import {
  AppWindowIcon,
  BoxesIcon,
  ClipboardCheckIcon,
  PackageCheckIcon,
} from "@animateicons/react/lucide";

export const pipelineSteps = [
  {
    number: "01",
    icon: ClipboardCheckIcon,
    label: "Preflight and stage",
    note: "Collect the selected configuration, run preflight checks, reject an existing destination, then create temporary staging under the operating system's temp directory.",
  },
  {
    number: "02",
    icon: BoxesIcon,
    label: "Generate and resolve",
    note: "Scaffold the selected Next.js application in staging, resolve the chosen packages and configuration, then write the selected architecture.",
  },
  {
    number: "03",
    icon: PackageCheckIcon,
    label: "Install and inspect",
    note: "Install dependencies once. Verify selected dependencies and dev dependencies, import declarations, local aliases, required and disabled files, and configuration consistency.",
  },
  {
    number: "04",
    icon: AppWindowIcon,
    label: "Build and applicable checks",
    note: "Run a Next.js production build for every project. TypeScript and the selected code-quality path run only when their conditions apply.",
  },
];

export const alwaysCheck = {
  label: "Next.js production build",
  condition: "Every generated project",
  detail: "The production build is always part of validation, regardless of the selected lint tool.",
};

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
    detail: "Neither ESLint nor Biome is run.",
  },
];

export const promotionStep = {
  label: "Promote only after validation",
  note: "Only after every applicable check succeeds does the CLI move the staged project to the requested destination.",
};
