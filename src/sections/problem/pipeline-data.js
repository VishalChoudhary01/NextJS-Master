/* ── Pipeline data & status derivation ─────────────────── */

export const steps = [
  { id: "nextjs", label: "Next.js", note: "create-next-app" },
  { id: "styling", label: "Styling", note: "pick a CSS approach" },
  { id: "libraries", label: "Libraries", note: "install dependencies" },
  { id: "config", label: "Configuration", note: "wire settings" },
  { id: "providers", label: "Providers", note: "wrap the app" },
  { id: "ui", label: "UI", note: "build the foundation" },
  { id: "cleanup", label: "Cleanup", note: "remove unused setup" },
];

/**
 * Derive statuses for all steps and connectors from an active step index.
 * activeStep is 0-indexed: step at activeStep is "active",
 * steps before it are "completed", steps after are "upcoming".
 */
export function derivePipelineState(activeStep = 2) {
  return steps.map((step, i) => {
    let status;
    if (activeStep < 0) {
      // All upcoming (reset state)
      status = "upcoming";
    } else if (activeStep >= steps.length) {
      // All completed
      status = "completed";
    } else if (i < activeStep) {
      status = "completed";
    } else if (i === activeStep) {
      status = "active";
    } else {
      status = "upcoming";
    }

    return { ...step, index: i, status };
  });
}

/**
 * Derive connector status between step i and step i+1.
 * Connector inherits the status of the preceding step.
 */
export function connectorStatus(stepStatus) {
  if (stepStatus === "completed") return "completed";
  if (stepStatus === "active") return "active";
  return "upcoming";
}
