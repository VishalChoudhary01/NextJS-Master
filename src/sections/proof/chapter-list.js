import { motion } from "motion/react";
import { cliChapters } from "@/data/media";
import { listItemReveal, shortListStagger } from "@/lib/motion";

function formatChapterTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const remainder = seconds % 60;

  return `${String(minutes).padStart(2, "0")}:${String(remainder).padStart(2, "0")}`;
}

export function ChapterList({ activeId, onSeek, variant = "responsive", prefersReduced = false }) {
  const isResponsive = variant === "responsive";

  return (
    <nav aria-label="CLI recording steps">
      <motion.ol
        initial={prefersReduced ? false : "hidden"}
        whileInView={prefersReduced ? undefined : "visible"}
        viewport={{ once: true, amount: 0.18 }}
        variants={shortListStagger}
        className={
          isResponsive
            ? "grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-1 lg:gap-1"
            : "flex flex-col gap-1"
        }
      >
        {cliChapters.map((chapter) => {
          const isActive = chapter.id === activeId;

          return (
            <motion.li key={chapter.id} variants={listItemReveal} className="min-w-0">
              <button
                type="button"
                onClick={() => onSeek(chapter)}
                aria-current={isActive ? "true" : undefined}
                aria-label={`Seek to ${formatChapterTime(chapter.time)} — ${chapter.label}`}
                className={[
                  "group relative flex min-h-[72px] w-full flex-col items-start justify-center gap-2 overflow-hidden border px-3 py-3 text-left transition-[background-color,border-color,color] duration-160 ease-out",
                  "rounded-[4px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary",
                  "lg:min-h-[48px] lg:flex-row lg:items-center lg:gap-3 lg:px-3 lg:py-2.5",
                  isActive
                    ? "border-[#6B5932] bg-[#1D1B15] text-foreground"
                    : "border-[#39372D] bg-transparent text-muted hover:border-[#514B3C] hover:bg-[#191811]",
                ].join(" ")}
              >
                {isActive && (
                  <span
                    className="absolute inset-y-2 left-0 w-[2px] bg-brand-primary"
                    aria-hidden="true"
                  />
                )}

                <span className="flex w-full items-center justify-between gap-2 lg:w-[3.4rem] lg:shrink-0 lg:justify-start">
                  <span
                    className={[
                      "font-mono text-[10px] tabular-nums",
                      isActive ? "text-brand-primary" : "text-[#777163]",
                    ].join(" ")}
                  >
                    {chapter.num}
                  </span>
                  <span className="font-mono text-[10px] tabular-nums text-[#8F897A]">
                    {formatChapterTime(chapter.time)}
                  </span>
                </span>

                <span
                  className={[
                    "min-w-0 text-[12px] leading-[1.35] lg:flex-1",
                    isActive ? "font-medium text-foreground" : "text-muted group-hover:text-foreground",
                  ].join(" ")}
                >
                  {chapter.label}
                </span>
              </button>
            </motion.li>
          );
        })}
      </motion.ol>
    </nav>
  );
}
