export const points = [
  {
    label: "Generation or validation fails",
    title: "Unvalidated output is not promoted.",
    description:
      "The CLI removes the staging directory and exits with an error. The requested destination is left without a partially generated project.",
  },
  {
    label: "The run is cancelled",
    title: "The active process is stopped and staging is cleaned up.",
    description:
      "On SIGINT or SIGTERM, the CLI stops the active child process and removes the temporary staging output before exiting.",
  },
  {
    label: "The final move fails",
    title: "A validated project is preserved.",
    description:
      "If generation and every applicable check succeeded but promotion fails, the CLI keeps the complete project in staging and prints its location plus a manual move command.",
  },
];
