/* ── Examples data ────────────────────────────────────────── */

export const examples = [
  {
    id: "marketing",
    label: "Marketing",
    type: "Landing Page",
    language: "TypeScript",
    styling: "Tailwind CSS v4",
    capabilities: ["Motion", "Lenis", "Theme", "React Icons"],
    accent: "brand-primary",
    folder: {
      src: ["app/", "components/", "sections/", "lib/"],
      app: ["layout.js", "page.js", "globals.css"],
      components: ["hero/", "features/", "ui/"],
    },
  },
  {
    id: "dashboard",
    label: "Dashboard",
    type: "Dashboard",
    language: "TypeScript",
    styling: "Tailwind CSS v4",
    capabilities: ["Redux Toolkit", "TanStack React Query", "Theme"],
    accent: "brand-decision",
    folder: {
      src: ["app/", "components/", "store/", "lib/"],
      app: ["layout.js", "page.js", "dashboard/"],
      components: ["charts/", "tables/", "ui/"],
    },
  },
  {
    id: "lightweight",
    label: "Lightweight",
    type: "Website",
    language: "JavaScript",
    styling: "Global CSS",
    capabilities: ["Navbar", "Selected pages"],
    accent: "brand-verified",
    folder: {
      src: ["app/", "components/", "styles/"],
      app: ["layout.js", "page.js", "globals.css"],
      components: ["navbar/", "footer/"],
    },
  },
];

/* ── Accent color map (dark-mode safe) ───────────────────── */

export const accentStyles = {
  "brand-primary": {
    iconBg: "bg-brand-primary/10 dark:bg-brand-primary/15",
    iconText: "text-brand-primary",
    check: "text-brand-primary dark:text-brand-primary",
    tagBg: "bg-brand-primary/8 dark:bg-brand-primary/12",
    tagText: "text-brand-primary dark:text-brand-primary",
    dot: "bg-brand-primary",
  },
  "brand-decision": {
    iconBg: "bg-brand-decision/10 dark:bg-brand-decision/15",
    iconText: "text-brand-decision",
    check: "text-brand-decision dark:text-brand-decision",
    tagBg: "bg-brand-decision/8 dark:bg-brand-decision/12",
    tagText: "text-brand-decision dark:text-brand-decision",
    dot: "bg-brand-decision",
  },
  "brand-verified": {
    iconBg: "bg-brand-verified/10 dark:bg-brand-verified/15",
    iconText: "text-brand-verified",
    check: "text-brand-verified dark:text-brand-verified",
    tagBg: "bg-brand-verified/8 dark:bg-brand-verified/12",
    tagText: "text-brand-verified dark:text-brand-verified",
    dot: "bg-brand-verified",
  },
};
