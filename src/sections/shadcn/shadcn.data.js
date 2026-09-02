/* ── Data — §64 ─────────────────────────────────────────── */

export const flowSteps = [
  "Choose shadcn/ui",
  "Select primitives",
  "Configure",
  "Generate UI components",
  "Wire into project",
  "Validate output",
];

export const treeLines = [
  { indent: 0, text: "components/", connector: "", type: "dir" },
  { indent: 1, text: "ui/", connector: "└── ", type: "dir" },
  { indent: 2, text: "button.*", connector: "├── ", type: "file" },
  { indent: 2, text: "card.*", connector: "├── ", type: "file" },
  { indent: 2, text: "skeleton.*", connector: "└── ", type: "file" },
];
