/* ── Trust lines — §48C ─────────────────────────────────── */

const trustLines = [
  "✓ Real npm package",
  "✓ Real CLI flow",
  "✓ Real generated project",
];

export function TrustLines({ size = "sm" }) {
  const textSize = size === "lg" ? "text-[13px]" : "text-[12px]";

  return (
    <div className="flex flex-col gap-1.5">
      {trustLines.map((line) => (
        <div
          key={line}
          className={`flex items-center gap-2 ${textSize} text-muted/60`}
        >
          <span
            className="inline-block size-1.5 rounded-full bg-brand-verified"
            aria-hidden="true"
          />
          {line}
        </div>
      ))}
    </div>
  );
}
