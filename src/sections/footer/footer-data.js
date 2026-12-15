const github = "https://github.com/VishalChoudhary01/NextJS-Master";
const npm = "https://www.npmjs.com/package/nextjs-master-setup";

export const navGroups = [
  {
    label: "Product",
    links: [
      { href: "#hero-terminal", label: "Explore the CLI" },
      { href: "#workflow-heading", label: "How it works" },
      { href: "#capabilities-heading", label: "What shapes output" },
    ],
  },
  {
    label: "Resources",
    links: [
      { href: npm, label: "npm package" },
      { href: github, label: "GitHub repository" },
    ],
  },
  {
    label: "Community",
    links: [
      { href: github + "/issues", label: "Report an issue" },
      { href: github + "/blob/main/LICENSE", label: "MIT License" },
    ],
  },
];
