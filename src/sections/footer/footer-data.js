import { siteConfig } from "@/config/site";

const github = siteConfig.links.github;
const landingRepository = siteConfig.links.landingRepository;
const npm = siteConfig.links.npm;

export const navGroups = [
  {
    label: "Product",
    links: [
      { href: "#hero-terminal", label: "Explore the CLI" },
      { href: "#workflow-heading", label: "How it works" },
      { href: "#capabilities-heading", label: "What shapes output" },
      { href: "#product-faq-heading", label: "Product questions" },
    ],
  },
  {
    label: "Resources",
    links: [
      { href: npm, label: "npm package" },
      { href: github, label: "CLI source repository" },
      { href: landingRepository, label: "Landing page source" },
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
