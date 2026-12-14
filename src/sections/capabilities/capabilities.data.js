export const categories = [
  {
    id: "build",
    label: "Build",
    shortLabel: "Foundation",
    icon: "code",
    summary: "Choose the language, styling and quality tools that shape the generated application.",
    items: [
      {
        name: "JavaScript or TypeScript",
        detail: "Choose plain JavaScript or typed application source. The choice controls generated file extensions and TypeScript checks.",
        output: ".js or .ts source",
      },
      {
        name: "Tailwind CSS v4",
        detail: "Use the utility-first styling path with the Tailwind v4 PostCSS integration.",
        output: "tailwindcss · @tailwindcss/postcss",
      },
      {
        name: "Global CSS",
        detail: "Use semantic global styles and CSS variables instead of Tailwind utilities.",
        output: "Global stylesheet",
      },
      {
        name: "React Compiler",
        detail: "Enable the React Compiler through the Next.js configuration and compiler Babel plugin.",
        output: "babel-plugin-react-compiler (development dependency)",
      },
      {
        name: "ESLint or Biome",
        detail: "Choose the project's quality tool, or select None to omit a linting tool.",
        output: "eslint · eslint-config-next or @biomejs/biome",
      },
    ],
  },
  {
    id: "state",
    label: "State & data",
    shortLabel: "State",
    icon: "database",
    summary: "Add client-state and server-state tools independently, only when the project needs them.",
    items: [
      {
        name: "Redux Toolkit",
        detail: "Generate a Redux store, provider, typed hooks and feature slices for the selected dashboard features.",
        output: "@reduxjs/toolkit · react-redux",
      },
      {
        name: "Zustand",
        detail: "Add a lightweight store with a reusable state module.",
        output: "zustand",
      },
      {
        name: "TanStack React Query",
        detail: "Add a query provider for caching and synchronizing server state.",
        output: "@tanstack/react-query",
      },
    ],
  },
  {
    id: "experience",
    label: "Experience",
    shortLabel: "Experience",
    icon: "sparkles",
    summary: "Choose the motion, scrolling and theme foundations that support the intended interface.",
    items: [
      {
        name: "Motion",
        detail: "Add reusable motion variants, transitions, presets and a reveal component.",
        output: "motion",
      },
      {
        name: "Lenis",
        detail: "Add a Lenis provider and configuration for smooth scrolling.",
        output: "lenis",
      },
      {
        name: "Theme",
        detail: "Add light, dark and system theme support with a reusable theme toggle.",
        output: "next-themes",
      },
    ],
  },
  {
    id: "forms",
    label: "Forms",
    shortLabel: "Forms",
    icon: "form",
    summary: "Keep form state and schema validation separate, combining them only when both are selected.",
    items: [
      {
        name: "React Hook Form",
        detail: "Generate a sample form and its form-state integration.",
        output: "react-hook-form",
      },
      {
        name: "Zod",
        detail: "Generate a validation schema. The resolver is included when React Hook Form and Zod are both selected.",
        output: "zod · @hookform/resolvers (when combined)",
      },
    ],
  },
  {
    id: "ui",
    label: "UI",
    shortLabel: "UI",
    icon: "layout",
    summary: "Select optional component primitives and icon libraries without making them mandatory.",
    items: [
      {
        name: "shadcn/ui",
        detail: "Available only with Tailwind CSS v4. Select the exact components to generate.",
        output: "clsx · tailwind-merge · selected Radix / CVA dependencies",
      },
      {
        name: "React Icons",
        detail: "Include the React Icons collection for access to multiple icon families.",
        output: "react-icons",
      },
      {
        name: "Lucide React",
        detail: "Include Lucide's tree-shakeable React icon components.",
        output: "lucide-react",
      },
    ],
  },
];
