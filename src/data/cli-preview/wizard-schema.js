export const generatorSnapshot = {
  packageVersion: "0.4.2",
  sourceRepository: "VishalChoudhary01/NextJS-Master-Setup",
  sourceBranch: "main",
  auditedOn: "2026-12-14",
};

export const wizardDefaults = {
  projectName: "my-project",
  projectType: "landing",
  language: "ts",
  packageManager: "npm",
  styling: "tailwind",
  codeQuality: "eslint",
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
  shadcnComponents: ["button", "card"],
  useClsx: false,
  useTailwindMerge: true,
  generateNavbar: true,
  sections: ["hero", "features", "cta"],
  pages: ["about", "contact"],
  dashboardFeatures: ["overview", "users", "settings"],
};

export const wizardGroups = [
  {
    id: "project",
    label: "Project",
    eyebrow: "01 / FOUNDATION",
    title: "Define the project",
    description: "Choose the application shape and the base tools used to scaffold it.",
    fields: [
      {
        id: "projectName",
        label: "Project directory",
        description: "This is supplied as the command argument, so the CLI name prompt is skipped.",
        type: "text",
        placeholder: "my-project",
      },
      {
        id: "projectType",
        label: "What are you building?",
        description: "The project type determines which structure choices are available.",
        type: "select",
        options: [
          { value: "landing", label: "Landing Page", detail: "Single-page marketing site" },
          { value: "website", label: "Website", detail: "Multi-page public site" },
          { value: "dashboard", label: "Dashboard", detail: "Application shell + domain features" },
        ],
      },
      {
        id: "language",
        label: "Language",
        type: "select",
        options: [
          { value: "ts", label: "TypeScript" },
          { value: "js", label: "JavaScript" },
        ],
      },
      {
        id: "packageManager",
        label: "Package manager",
        type: "select",
        options: [
          { value: "npm", label: "npm" },
          { value: "pnpm", label: "pnpm" },
          { value: "yarn", label: "Yarn" },
          { value: "bun", label: "Bun" },
        ],
      },
      {
        id: "styling",
        label: "Styling",
        type: "select",
        options: [
          { value: "tailwind", label: "Tailwind CSS v4" },
          { value: "global-css", label: "Global CSS" },
        ],
      },
      {
        id: "codeQuality",
        label: "Code quality",
        type: "select",
        options: [
          { value: "eslint", label: "ESLint" },
          { value: "biome", label: "Biome" },
          { value: "none", label: "None" },
        ],
      },
    ],
  },
  {
    id: "foundation",
    label: "Foundation",
    eyebrow: "02 / EXPERIENCE",
    title: "Choose the foundation",
    description: "Optional runtime and experience tools are included only when selected.",
    fields: [
      { id: "useReactCompiler", label: "React Compiler", description: "Add the React Compiler configuration and plugin.", type: "toggle" },
      { id: "useMotion", label: "Motion", description: "Add Motion primitives and reusable animation files.", type: "toggle" },
      { id: "useLenis", label: "Lenis smooth scrolling", description: "Add the Lenis provider and configuration.", type: "toggle" },
      { id: "useTheme", label: "Light / dark / system theme", description: "Add next-themes and a reusable theme toggle.", type: "toggle" },
    ],
  },
  {
    id: "state",
    label: "State & Data",
    eyebrow: "03 / APPLICATION",
    title: "Select state and forms",
    description: "Choose state, server-data and form tools independently.",
    fields: [
      { id: "useRedux", label: "Redux Toolkit", description: "Global application state with Redux Toolkit and React Redux.", type: "toggle" },
      { id: "useZustand", label: "Zustand", description: "Lightweight client state store.", type: "toggle" },
      { id: "useReactQuery", label: "TanStack React Query", description: "Server-state cache and query provider.", type: "toggle" },
      { id: "useHookForm", label: "React Hook Form", description: "Form state and field handling.", type: "toggle" },
      { id: "useZod", label: "Zod", description: "Schema validation; the resolver is added when React Hook Form is also selected.", type: "toggle" },
    ],
  },
  {
    id: "ui",
    label: "UI",
    eyebrow: "04 / INTERFACE",
    title: "Choose UI utilities",
    description: "Icon libraries and component primitives stay optional.",
    fields: [
      { id: "useReactIcons", label: "React Icons", description: "Include the React Icons package.", type: "toggle" },
      { id: "useLucide", label: "Lucide Icons", description: "Include Lucide React.", type: "toggle" },
      { id: "useShadcn", label: "shadcn/ui", description: "Available only with Tailwind CSS v4.", type: "toggle", when: { field: "styling", equals: "tailwind" } },
      {
        id: "shadcnComponents",
        label: "shadcn/ui components",
        description: "Choose which primitives the generator should add.",
        type: "multi",
        when: { field: "useShadcn", equals: true },
        options: [
          { value: "button", label: "Button" },
          { value: "card", label: "Card" },
          { value: "input", label: "Input" },
          { value: "label", label: "Label" },
          { value: "separator", label: "Separator" },
          { value: "skeleton", label: "Skeleton" },
        ],
      },
      {
        id: "useClsx",
        label: "clsx",
        description: "Conditional class utility; skipped when shadcn/ui is selected.",
        type: "toggle",
        when: { field: "styling", equals: "tailwind", and: { field: "useShadcn", equals: false } },
      },
      {
        id: "useTailwindMerge",
        label: "tailwind-merge",
        description: "Merge conflicting Tailwind class names; skipped when shadcn/ui is selected.",
        type: "toggle",
        when: { field: "styling", equals: "tailwind", and: { field: "useShadcn", equals: false } },
      },
    ],
  },
  {
    id: "structure",
    label: "Structure",
    eyebrow: "05 / PROJECT SHAPE",
    title: "Choose the generated structure",
    description: "Only the selected sections, pages or dashboard features are created.",
    fields: [
      { id: "generateNavbar", label: "Generate a Navbar?", description: "Add a shared navigation component.", type: "toggle" },
      {
        id: "sections",
        label: "Landing sections",
        type: "multi",
        when: { field: "projectType", equals: "landing" },
        options: [
          { value: "hero", label: "Hero" },
          { value: "features", label: "Features" },
          { value: "testimonials", label: "Testimonials" },
          { value: "pricing", label: "Pricing" },
          { value: "faq", label: "FAQ" },
          { value: "cta", label: "CTA" },
        ],
      },
      {
        id: "pages",
        label: "Website pages",
        type: "multi",
        when: { field: "projectType", equals: "website" },
        options: [
          { value: "about", label: "About" },
          { value: "contact", label: "Contact" },
          { value: "projects", label: "Projects" },
          { value: "blog", label: "Blog" },
        ],
      },
      {
        id: "dashboardFeatures",
        label: "Dashboard features",
        type: "multi",
        when: { field: "projectType", equals: "dashboard" },
        options: [
          { value: "overview", label: "Overview" },
          { value: "users", label: "Users" },
          { value: "settings", label: "Settings" },
          { value: "products", label: "Products" },
          { value: "orders", label: "Orders" },
        ],
      },
    ],
  },
];

export function isFieldVisible(field, config) {
  if (!field.when) return true;
  const { field: dependency, equals, and } = field.when;
  const matches = config[dependency] === equals;
  if (!matches) return false;
  return and ? config[and.field] === and.equals : true;
}
