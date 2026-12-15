"use strict";

const output = (text, tone = "muted") => ({ text, tone });

const toggleChoice = (id, question, enabled) => ({
  id,
  type: "choice",
  phase: "configuring",
  question,
  options: ["Yes", "No"],
  startIndex: enabled ? 1 : 0,
  selectedIndex: enabled ? 0 : 1,
  promptDelay: 55,
  stepDuration: 110,
  confirmDelay: 60,
  hold: 45,
});

export const terminalSequence = [
  {
    id: "install-command",
    type: "command",
    phase: "typing",
    command: "npx nextjs-master-setup@latest",
    duration: 1.35,
    hold: 260,
  },
  {
    id: "project-name",
    type: "input",
    phase: "configuring",
    question: "Project name",
    value: "my-next-app",
    duration: 0.52,
    hold: 180,
  },
  {
    id: "project-type",
    type: "choice",
    phase: "configuring",
    question: "What are you building?",
    options: ["Landing Page", "Website", "Dashboard"],
    startIndex: 2,
    selectedIndex: 0,
    stepDuration: 190,
    hold: 220,
  },
  {
    id: "language",
    type: "choice",
    phase: "configuring",
    question: "Language",
    options: ["TypeScript", "JavaScript"],
    startIndex: 1,
    selectedIndex: 0,
    stepDuration: 180,
    hold: 180,
  },
  {
    id: "package-manager",
    type: "choice",
    phase: "configuring",
    question: "Package manager",
    options: ["npm", "pnpm", "Yarn", "Bun"],
    startIndex: 3,
    selectedIndex: 0,
    stepDuration: 170,
    hold: 180,
  },
  {
    id: "styling",
    type: "choice",
    phase: "configuring",
    question: "Styling",
    options: ["Tailwind CSS v4", "Global CSS"],
    startIndex: 1,
    selectedIndex: 0,
    stepDuration: 180,
    hold: 190,
  },
  {
    id: "quality",
    type: "choice",
    phase: "configuring",
    question: "Code quality",
    options: ["ESLint", "Biome", "None"],
    startIndex: 2,
    selectedIndex: 0,
    stepDuration: 170,
    hold: 170,
  },
    ...toggleChoice("react-compiler", "Use React Compiler?", true),
    ...toggleChoice("use-motion", "Add Motion?", true),
    ...toggleChoice("use-lenis", "Add Lenis smooth scrolling?", true),
    ...toggleChoice("use-theme", "Add dark / light / system theme?", true),
    ...toggleChoice("use-redux", "Add Redux Toolkit?", false),
    ...toggleChoice("use-zustand", "Add Zustand state management?", false),
    ...toggleChoice("use-react-query", "Add TanStack React Query?", false),
    ...toggleChoice("use-hook-form", "Add React Hook Form?", false),
    ...toggleChoice("use-zod", "Add Zod validation?", false),
    ...toggleChoice("use-react-icons", "Add React Icons?", true),
    ...toggleChoice("use-lucide", "Add Lucide Icons?", false),
    ...toggleChoice("use-shadcn", "Add shadcn/ui?", false),
    ...toggleChoice("use-clsx", "Add clsx?", false),
    ...toggleChoice("use-tailwind-merge", "Add tailwind-merge?", true),
    ...toggleChoice("generate-navbar", "Generate a Navbar?", true),
  {
    id: "landing-sections",
    type: "multi-choice",
    phase: "configuring",
    question: "Landing sections · Space to toggle",
    options: ["Hero", "Features", "Testimonials", "Pricing", "FAQ", "CTA"],
    selectedIndices: [0, 1, 5],
    scanDuration: 135,
    hold: 220,
  },
  {
    id: "resolve-output",
    type: "output",
    phase: "generating",
    lines: [
      output("◇  Resolving the selected project architecture...", "step"),
      output("◆  nextjs-master-setup 0.4.2", "strong"),
      output("│  npm  ·  TypeScript  ·  Tailwind CSS v4", "info"),
      output("│  Selected: Motion, Lenis, Theme, React Icons, tailwind-merge", "muted"),
      output("✔  5 optional integrations confirmed.", "success"),
    ],
    hold: 420,
  },
  {
    id: "create-output",
    type: "output",
    phase: "generating",
    lines: [
      output("◇  Generating conditional architecture in a staging project...", "step"),
      output("✔  Project structure and configuration files created.", "success"),
    ],
    hold: 360,
  },
  {
    id: "install-output",
    type: "output",
    phase: "installing",
    lines: [
      output("◇  Installing 10 selected packages", "step"),
      output("│  Dependencies", "muted"),
      output("│  motion · lenis · next-themes · react-icons · tailwind-merge", "package"),
      output("│  Dev dependencies", "muted"),
      output("│  eslint · eslint-config-next · tailwindcss · @tailwindcss/postcss · babel-plugin-react-compiler", "package"),
      output("✔  Package installation completed.", "success"),
    ],
    hold: 470,
  },
  {
    id: "validation-output",
    type: "output",
    phase: "validating",
    lines: [
      output("◇  Validating generated project integrity...", "step"),
      output("✔  Generated files and imports passed integrity checks.", "success"),
      output("◇  Building generated Next.js project...", "step"),
      output("✔  Next.js build passed.", "success"),
      output("◇  Running TypeScript and ESLint checks...", "step"),
      output("✔  Type checking and lint checks passed.", "success"),
      output("◆  Created and validated my-next-app.", "success"),
    ],
    hold: 420,
  },
  {
    id: "change-directory",
    type: "command",
    phase: "typing",
    command: "cd my-next-app",
    duration: 0.55,
    hold: 210,
  },
  {
    id: "start-dev-server",
    type: "command",
    phase: "typing",
    command: "npm run dev",
    duration: 0.62,
    hold: 180,
  },
  {
    id: "server-output",
    type: "output",
    phase: "starting-server",
    lines: [
      output("> my-next-app@0.1.0 dev", "muted"),
      output("> next dev", "muted"),
      output("", "muted"),
      output("▲  Next.js", "info"),
      output("-   Local:  http://localhost:3000", "answer"),
      output("✓  Ready", "success"),
    ],
    hold: 1900,
  },
];

const toStaticLine = (event) => {
  if (event.type === "command") {
    return { ...event, text: event.command };
  }

  if (event.type === "input") {
    return { ...event };
  }

  if (event.type === "choice") {
    return { ...event };
  }

  if (event.type === "multi-choice") {
    return { ...event };
  }

  return { ...event };
};

export const terminalStaticLines = terminalSequence.map(toStaticLine);
