export const categories = [
  {
    id: "build",
    label: "Build",
    shortLabel: "Foundation",
    icon: "code",
    summary: "The project language, styling path and code-quality choice shape the source files and developer tooling.",
    items: [
      {
        name: "JavaScript or TypeScript",
        detail: "Choose plain JavaScript or typed application source. The selection also controls whether the generated project receives a TypeScript check.",
        effectLabel: "Source extensions",
        output: ".js / .jsx or .ts / .tsx",
      },
      {
        name: "Tailwind CSS v4",
        detail: "Use the utility-first styling path with the Tailwind v4 PostCSS integration.",
        effectLabel: "Development tools",
        output: "tailwindcss · @tailwindcss/postcss",
      },
      {
        name: "Global CSS",
        detail: "Use semantic global styles and CSS variables instead of the Tailwind utility path.",
        effectLabel: "Styling path",
        output: "Global stylesheet; no Tailwind packages",
      },
      {
        name: "React Compiler",
        detail: "Enable the compiler through the Next.js configuration and its Babel plugin.",
        effectLabel: "Compiler setup",
        output: "babel-plugin-react-compiler · Next.js config",
      },
      {
        name: "ESLint, Biome or None",
        detail: "Choose one quality path. The selected tool is added to development tooling; None omits a lint tool.",
        effectLabel: "Development tools",
        output: "eslint + eslint-config-next · or @biomejs/biome",
      },
    ],
  },
  {
    id: "state",
    label: "State & data",
    shortLabel: "State",
    icon: "database",
    summary: "Client state and server state are separate choices. Add either tool independently, or combine them when the application needs both.",
    items: [
      {
        name: "Redux Toolkit",
        detail: "Generate the Redux store, provider, hooks and feature slices alongside the selected state dependency.",
        effectLabel: "Packages and source",
        output: "@reduxjs/toolkit · react-redux · store / provider / hooks / slices",
      },
      {
        name: "Zustand",
        detail: "Add a lightweight client store with reusable state modules.",
        effectLabel: "Packages and source",
        output: "zustand · src/state/zustand/*",
      },
      {
        name: "TanStack React Query",
        detail: "Add the query provider and application provider wiring for cached server state.",
        effectLabel: "Packages and provider",
        output: "@tanstack/react-query · query-provider",
      },
    ],
  },
  {
    id: "experience",
    label: "Experience",
    shortLabel: "Experience",
    icon: "sparkles",
    summary: "Optional motion, scrolling and theme foundations provide reusable behavior without forcing every project to include them.",
    items: [
      {
        name: "Motion",
        detail: "Add reusable variants, transitions, presets and a reveal component.",
        effectLabel: "Package and source",
        output: "motion · lib/motion/* · components/motion/reveal",
      },
      {
        name: "Lenis",
        detail: "Add the Lenis provider and configuration for smooth scrolling.",
        effectLabel: "Package and provider",
        output: "lenis · lib/lenis/*",
      },
      {
        name: "Theme",
        detail: "Add light, dark and system theme support with provider wiring and a reusable theme toggle.",
        effectLabel: "Package and source",
        output: "next-themes · theme-toggle · app providers",
      },
    ],
  },
  {
    id: "forms",
    label: "Forms",
    shortLabel: "Forms",
    icon: "form",
    summary: "Form handling and schema validation remain independent. The resolver is only included when both are selected.",
    items: [
      {
        name: "React Hook Form",
        detail: "Add form state handling and a generated example form.",
        effectLabel: "Package and source",
        output: "react-hook-form · src/forms/example-form",
      },
      {
        name: "Zod",
        detail: "Add schema validation and a generated schema file. When React Hook Form is also selected, include the resolver integration.",
        effectLabel: "Conditional packages",
        output: "zod · @hookform/resolvers (with React Hook Form)",
      },
    ],
  },
  {
    id: "ui",
    label: "UI",
    shortLabel: "UI",
    icon: "layout",
    summary: "Choose component primitives and icon libraries individually. shadcn/ui is available only on the Tailwind CSS v4 path.",
    items: [
      {
        name: "shadcn/ui",
        detail: "Select the exact components to generate. Button adds its CVA and Radix Slot dependencies; Separator adds its Radix dependency.",
        effectLabel: "Conditional packages",
        output: "clsx · tailwind-merge · CVA / Radix packages for selected components",
      },
      {
        name: "React Icons",
        detail: "Include the React Icons collection to access multiple icon families.",
        effectLabel: "Runtime package",
        output: "react-icons",
      },
      {
        name: "Lucide React",
        detail: "Include Lucide's React icon components.",
        effectLabel: "Runtime package",
        output: "lucide-react",
      },
      {
        name: "Class-name utilities",
        detail: "Available on the Tailwind path when shadcn/ui is not selected; these choices are then asked separately.",
        effectLabel: "Conditional packages",
        output: "clsx · tailwind-merge",
      },
    ],
  },
];
