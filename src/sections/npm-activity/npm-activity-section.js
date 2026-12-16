"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";
import { SiNpm } from "react-icons/si";
import { ExternalLink } from "lucide-react";

const numberFormat = new Intl.NumberFormat("en-US");
const rollEase = [0.22, 1, 0.36, 1];

function RollingDownloadNumber({ value, prefersReducedMotion }) {
  const numberRef = useRef(null);
  const isInView = useInView(numberRef, {
    once: true,
    amount: 0.65,
  });

  const formattedValue = numberFormat.format(value);
  const shouldReveal = isInView || prefersReducedMotion;

  return (
    <span
      ref={numberRef}
      aria-hidden="true"
      className="inline-flex items-baseline whitespace-nowrap font-mono tabular-nums"
    >
      {Array.from(formattedValue, (character, index) => {
        if (!/\d/.test(character)) {
          return (
            <span key={"separator-" + index} className="inline-block">
              {character}
            </span>
          );
        }

        const digit = Number(character);

        return (
          <span
            key={"digit-" + index}
            className="inline-block h-[1em] overflow-hidden align-bottom"
          >
            <motion.span
              initial={{ y: "0em" }}
              animate={{
                y: shouldReveal ? "-" + digit + "em" : "0em",
              }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.82,
                delay: prefersReducedMotion
                  ? 0
                  : shouldReveal
                    ? 0.16 + index * 0.035
                    : 0,
                ease: rollEase,
              }}
              className="flex flex-col leading-none"
            >
              {Array.from({ length: 10 }, (_, number) => (
                <span
                  key={number}
                  className="block h-[1em] leading-none"
                >
                  {number}
                </span>
              ))}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
}

export function NpmActivitySection({ npmVersion = null, downloadCount = null }) {
  const prefersReducedMotion = useReducedMotion();
  const reduceMotion = Boolean(prefersReducedMotion);
  const activityFrameRef = useRef(null);
  const activityFrameInView = useInView(activityFrameRef, { amount: 0.18 });
  const hasDownloads =
    typeof downloadCount === "number" &&
    Number.isFinite(downloadCount) &&
    downloadCount >= 0;

  const fullDownloadCount = hasDownloads
    ? numberFormat.format(downloadCount)
    : null;

  return (
    <section
      aria-label="npm package and download activity"
      className="relative isolate w-full overflow-x-clip bg-background py-4 sm:py-5"
    >
      <div className="relative mx-auto w-full max-w-[1600px] px-1 sm:px-2">
        <div
          ref={activityFrameRef}
          className="relative isolate overflow-hidden rounded-[6px] bg-[#625C4E]/70 p-[2px]"
        >
          {!reduceMotion ? (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 rounded-[6px] p-[2px]"
              style={{
                WebkitMask:
                  "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                WebkitMaskComposite: "xor",
                mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                maskComposite: "exclude",
              }}
            >
              <motion.div
                initial={{ left: "50%", top: "0%" }}
                animate={
                  activityFrameInView
                    ? {
                        left: ["50%", "100%", "100%", "100%", "50%", "0%", "0%", "0%", "50%"],
                        top: ["0%", "0%", "50%", "100%", "100%", "100%", "50%", "0%", "0%"],
                      }
                    : { left: "50%", top: "0%" }
                }
                transition={
                  activityFrameInView
                    ? {
                        duration: 12,
                        ease: [0.37, 0, 0.63, 1],
                        repeat: Infinity,
                      }
                    : { duration: 0.2, ease: rollEase }
                }
                className="pointer-events-none absolute left-1/2 top-0 z-0 size-[220px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(235,196,93,0.98)_0%,rgba(195,154,67,0.55)_27%,rgba(195,154,67,0.14)_54%,transparent_72%)] opacity-90"
              />
            </div>
          ) : null}

          <div className="relative z-10 overflow-hidden rounded-[4px] bg-[#F4F0E7]/80 backdrop-blur-xl dark:bg-[#10100E]/80">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 7 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{
                duration: reduceMotion ? 0 : 0.42,
                ease: rollEase,
              }}
              className="relative mx-auto flex w-full min-w-0 flex-col gap-3.5 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-7 sm:py-3.5 lg:px-10 xl:px-14 2xl:px-16"
            >
              <div className="flex min-w-0 items-center gap-3">
                <SiNpm
                  size={27}
                  className="shrink-0 text-[#CB3837]"
                  aria-hidden="true"
                />

                <div className="flex min-w-0 flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                  <span className="min-w-0 truncate text-[13px] font-semibold tracking-[-0.025em] text-foreground sm:text-sm">
                    nextjs-master-setup
                  </span>

                  {npmVersion ? (
                    <span className="shrink-0 font-mono text-[9px] tabular-nums text-muted sm:text-[10px]">
                      v{npmVersion}
                    </span>
                  ) : null}
                </div>
              </div>

              <div className="flex min-w-0 flex-wrap items-baseline gap-x-4 gap-y-2 sm:justify-end">
                <div
                  role="group"
                  aria-label={
                    hasDownloads
                      ? fullDownloadCount + " downloads in the last 7 days"
                      : "Download activity is temporarily unavailable"
                  }
                  className="flex min-w-0 flex-wrap items-baseline gap-x-2.5 gap-y-1"
                >
                  {hasDownloads ? (
                    <span
                      title={fullDownloadCount + " downloads"}
                      className="whitespace-nowrap font-mono text-[clamp(1.85rem,3.2vw,2.55rem)] font-medium leading-none tracking-[-0.075em] text-foreground"
                    >
                      <RollingDownloadNumber
                        value={downloadCount}
                        prefersReducedMotion={reduceMotion}
                      />
                    </span>
                  ) : null}

                  <span
                    className="text-[10px] font-medium leading-none tracking-[-0.005em] text-muted sm:text-[11px]"
                    role={hasDownloads ? undefined : "status"}
                  >
                    {hasDownloads
                      ? "Downloads · last 7 days"
                      : "Download data temporarily unavailable"}
                  </span>
                </div>

                <a
                  href="https://www.npmjs.com/package/nextjs-master-setup"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View nextjs-master-setup on npm (opens in a new tab)"
                  className="group inline-flex min-h-8 shrink-0 items-center gap-1.5 py-1 text-[10px] font-semibold text-muted transition-colors duration-200 hover:text-brand-primary focus-visible:rounded-[3px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary sm:text-[11px] motion-reduce:transition-none"
                >
                  View on npm
                  <ExternalLink
                    size={11}
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none motion-reduce:transition-none"
                  />
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
