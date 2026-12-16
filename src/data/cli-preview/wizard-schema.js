export const generatorSnapshot = {
  packageVersion: "0.4.2",
  sourceRepository: "VishalChoudhary01/NextJS-Master-Setup",
  sourceCommit: "57365529bf3887129d814f1a00d63b37e27e2ea8",
  auditedOn: "2026-12-14",
};

// This browser walkthrough mirrors the published CLI prompt order.
// Fields with no default in the CLI intentionally start unselected here.
export const wizardDefaults = {
  useReactCompiler: true,
  useMotion: true,
  useLenis: true,
  useTheme: true,
  useRedux: false,
  useZustand: false,
  useReactQuery: false,
  useHookForm: false,
  useZod: false,
  useReactIcons: true,
  useLucide: false,
  useShadcn: false,
  useClsx: false,
  useTailwindMerge: true,
  generateNavbar: true,
  shadcnComponents: ["button", "card"],
  sections: ["hero", "features", "cta"],
  pages: ["about", "contact"],
  dashboardFeatures: ["overview", "users", "settings"],
};

const toggle = (id, label, description, defaultValue) => ({
  id,
  label,
  description,
  type: "toggle",
  defaultValue,
});

const multi = (id, label, options, initialValues = []) => ({
  id,
  label,
  type: "multi",
  options: options.map(([value, optionLabel]) => ({ value, label: optionLabel })),
  initialValues,
});

export const wizardGroups = [
  {
    id: "project",
    label: "Project",
    fields: [
      {
        id: "projectName",
        label: "Project name",
        description: "This value is passed as the project-name argument, so the CLI skips its separate name prompt.",
        type: "text",
        placeholder: "my-site",
      },
      {
        id: "projectType",
        label: "What are you building?",
        type: "select",
        options: [
          { value: "landing", label: "Landing Page", hint: "Single-page marketing site" },
          { value: "website", label: "Website", hint: "Multi-page public site" },
          { value: "dashboard", label: "Dashboard", hint: "Application shell + domain features" },
        ],
      },
      {
        id: "language",
        label: "Language",
        type: "select",
        options: [
          { value: "ts", label: "TypeScript", hint: "Typed application source" },
          { value: "js", label: "JavaScript", hint: "Standard JavaScript source" },
        ],
      },
      {
        id: "packageManager",
        label: "Package manager",
        description: "The CLI detects the local default and lets you choose another.",
        type: "select",
        options: [
          { value: "npm", label: "npm", hint: "Default Node package manager" },
          { value: "pnpm", label: "pnpm", hint: "Fast, space-efficient installs" },
          { value: "yarn", label: "Yarn", hint: "Classic Yarn workflow" },
          { value: "bun", label: "Bun", hint: "Bun runtime + package manager" },
        ],
      },
      {
        id: "styling",
        label: "Styling",
        type: "select",
        options: [
          { value: "tailwind", label: "Tailwind CSS v4", hint: "Utility-first styling" },
          { value: "global-css", label: "Global CSS", hint: "Semantic classes and variables" },
        ],
      },
      {
        id: "codeQuality",
        label: "Code quality",
        type: "select",
        options: [
          { value: "eslint", label: "ESLint", hint: "Next.js-compatible linting" },
          { value: "biome", label: "Biome", hint: "Linting and formatting" },
          { value: "none", label: "None", hint: "No project lint tool" },
        ],
      },
    ],
  },
  {
    id: "foundation",
    label: "Foundation",
    fields: [
      toggle("useReactCompiler", "Use React Compiler?", "Add the React Compiler configuration and plugin.", true),
      toggle("useMotion", "Add Motion?", "Add Motion primitives and reusable animation files.", true),
      toggle("useLenis", "Add Lenis smooth scrolling?", "Add the Lenis provider and configuration.", true),
      toggle("useTheme", "Add dark / light / system theme?", "Add theme support and a reusable theme toggle.", true),
    ],
  },
  {
    id: "state",
    label: "State & Data",
    fields: [
      toggle("useRedux", "Add Redux Toolkit?", "Global application state with Redux Toolkit and React Redux.", false),
      toggle("useZustand", "Add Zustand state management?", "Lightweight client state store.", false),
      toggle("useReactQuery", "Add TanStack React Query?", "Server-state cache and query provider.", false),
      toggle("useHookForm", "Add React Hook Form?", "Form state and field handling.", false),
      toggle("useZod", "Add Zod validation?", "Schema validation; the resolver is added when React Hook Form is also selected.", false),
    ],
  },
  {
    id: "ui",
    label: "UI",
    fields: [
      toggle("useReactIcons", "Add React Icons?", "Include the React Icons package.", true),
      toggle("useLucide", "Add Lucide Icons?", "Include Lucide React.", false),
      {
        ...toggle("useShadcn", "Add shadcn/ui?", "Available only with Tailwind CSS v4.", false),
        when: (config) => config.styling === "tailwind",
      },
      {
        ...toggle("useClsx", "Add clsx?", "Conditional class utility.", false),
        when: (config) => config.styling === "tailwind" && !config.useShadcn,
      },
      {
        ...toggle("useTailwindMerge", "Add tailwind-merge?", "Merge conflicting Tailwind class names.", true),
        when: (config) => config.styling === "tailwind" && !config.useShadcn,
      },
      {
        ...multi("shadcnComponents", "shadcn/ui components", [
          ["button", "Button"],
          ["card", "Card"],
          ["input", "Input"],
          ["label", "Label"],
          ["separator", "Separator"],
          ["skeleton", "Skeleton"],
        ], ["button", "card"]),
        when: (config) => config.useShadcn === true,
      },
    ],
  },
  {
    id: "structure",
    label: "Structure",
    fields: [
      toggle("generateNavbar", "Generate a Navbar?", "Add a shared navigation component.", true),
      {
        ...multi("sections", "Landing sections", [
          ["hero", "Hero"],
          ["features", "Features"],
          ["testimonials", "Testimonials"],
          ["pricing", "Pricing"],
          ["faq", "FAQ"],
          ["cta", "CTA"],
        ], ["hero", "features", "cta"]),
        when: (config) => config.projectType === "landing",
      },
      {
        ...multi("pages", "Website pages", [
          ["about", "About"],
          ["contact", "Contact"],
          ["projects", "Projects"],
          ["blog", "Blog"],
        ], ["about", "contact"]),
        when: (config) => config.projectType === "website",
      },
      {
        ...multi("dashboardFeatures", "Dashboard features", [
          ["overview", "Overview"],
          ["users", "Users"],
          ["settings", "Settings"],
          ["products", "Products"],
          ["orders", "Orders"],
        ], ["overview", "users", "settings"]),
        when: (config) => config.projectType === "dashboard",
      },
    ],
  },
];

export function isFieldVisible(field, config) {
  return typeof field.when === "function" ? field.when(config) : true;
}

export function getWizardFieldDefault(field, config) {
  if (field.id === "useMotion" || field.id === "useLenis") {
    return config.projectType === "dashboard" ? false : field.defaultValue;
  }
  if (field.type === "toggle") return field.defaultValue;
  if (field.type === "multi") return field.initialValues || [];
  return undefined;
}
