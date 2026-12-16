export const defaultComponents = ["button", "card"];

export const sharedDependencies = ["clsx", "tailwind-merge"];

export const sharedFiles = [
  {
    path: "components.json",
    detail: "shadcn/ui configuration, aliases and CSS entry point.",
  },
  {
    path: "src/lib/utils.ts / .js",
    detail: "The cn() helper, using clsx and tailwind-merge.",
  },
  {
    path: "src/components/ui/index.ts / .js",
    detail: "Barrel exports; written only when at least one component is selected.",
  },
];

export const primitives = [
  {
    id: "button",
    label: "Button",
    description: "Actions and calls to action, with variant and size options.",
    file: "src/components/ui/button.tsx / button.js",
    exports: "Button · buttonVariants",
    extraDependencies: ["class-variance-authority", "@radix-ui/react-slot"],
    dependencyNote: "Adds variant composition and Radix Slot for asChild.",
  },
  {
    id: "card",
    label: "Card",
    description: "Composable content surface with header, title and content exports.",
    file: "src/components/ui/card.tsx / card.js",
    exports: "Card · CardHeader · CardTitle · CardContent",
    extraDependencies: [],
    dependencyNote: "Uses the shared cn() utility; no extra component package.",
  },
  {
    id: "input",
    label: "Input",
    description: "A styled native input with type support and standard input attributes.",
    file: "src/components/ui/input.tsx / input.js",
    exports: "Input",
    extraDependencies: [],
    dependencyNote: "Uses the shared cn() utility; no extra component package.",
  },
  {
    id: "label",
    label: "Label",
    description: "A semantic label element with the generated form-control styles.",
    file: "src/components/ui/label.tsx / label.js",
    exports: "Label",
    extraDependencies: [],
    dependencyNote: "Uses the shared cn() utility; no extra component package.",
  },
  {
    id: "separator",
    label: "Separator",
    description: "An accessible horizontal or vertical divider from Radix UI.",
    file: "src/components/ui/separator.tsx / separator.js",
    exports: "Separator",
    extraDependencies: ["@radix-ui/react-separator"],
    dependencyNote: "Adds Radix Separator for orientation and decorative behavior.",
  },
  {
    id: "skeleton",
    label: "Skeleton",
    description: "A lightweight loading placeholder for content that has not resolved.",
    file: "src/components/ui/skeleton.tsx / skeleton.js",
    exports: "Skeleton",
    extraDependencies: [],
    dependencyNote: "Uses the shared cn() utility; no extra component package.",
  },
];
