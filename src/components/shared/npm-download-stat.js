import { AnimatedNumber } from "@/components/common/animated-number";

/**
 * Trust signal placed below the Hero CTA row.
 * Server component — fetches download count at build/request time.
 *
 * Per FINAL_DESIGN.md §35:
 *   "✓ Published on npm · [real count] downloads this month"
 *
 * Per §41: if API unavailable, shows "✓ Published on npm" without a fake number.
 */
export async function NpmDownloadStat({ count }) {
  const hasCount = typeof count === "number" && count > 0;

  return (
    <div
      className="flex items-center gap-2 text-[13px] text-muted"
      role="status"
      aria-label={
        hasCount
          ? `Published on npm with ${count.toLocaleString("en-US")} downloads this month`
          : "Published on npm"
      }
    >
      <span className="inline-block size-1.5 rounded-full bg-brand-verified" aria-hidden="true" />
      <span>
        Published on npm
        {hasCount && (
          <>
            {" "}&middot;{" "}
            <AnimatedNumber value={count} className="tabular-nums" />
            {" "}downloads this month
          </>
        )}
      </span>
    </div>
  );
}
