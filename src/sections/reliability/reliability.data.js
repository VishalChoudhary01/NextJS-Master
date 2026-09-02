import { GitBranch, ShieldCheck, Monitor } from "lucide-react";

/* -- Data -------------------------------------------------- */

export const points = [
  {
    icon: GitBranch,
    title: "Conditional generation",
    description:
      "Only selected capabilities become part of the generated architecture.",
    color: "brand-primary",
  },
  {
    icon: ShieldCheck,
    title: "Validation",
    description:
      "Generated projects go through the supported validation lifecycle.",
    color: "brand-verified",
  },
  {
    icon: Monitor,
    title: "Cross-platform workflow",
    description:
      "The generator is designed around package-manager workflows across Windows, macOS, and Linux.",
    color: "brand-decision",
  },
];
