export const points = [
  {
    label: "Generation or validation fails",
    title: "Unvalidated output is not promoted.",
    description:
      "The CLI attempts to remove the staging directory and exits with an error. The requested destination is left without a partially generated project.",
  },
  {
    label: "The run is cancelled",
    title: "The active process is stopped; staging cleanup is attempted.",
    description:
      "On SIGINT or SIGTERM, the CLI attempts to stop the active child process and best-effort removes the temporary staging output before exiting.",
  },
  {
    label: "The final move fails",
    title: "A validated project is preserved.",
    description:
      "If generation and every applicable check succeeded but promotion fails, the CLI keeps the complete project in staging and prints its location plus a manual move command.",
  },
];
