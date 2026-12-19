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

function PerimeterEdgeGlow({ active, axis, positions, opacities, times, className }) {
  const positionProperty = axis === "x" ? "left" : "top";
  const initialPosition = positions[0];

  return (
    <motion.div
      initial={{ [positionProperty]: initialPosition, opacity: 0 }}
      animate={
        active
          ? {
              [positionProperty]: positions,
              opacity: opacities,
            }
          : {
              [positionProperty]: initialPosition,
              opacity: 0,
            }
      }
      transition={
        active
          ? {
              duration: 12,
              ease: "linear",
              repeat: Infinity,
              times,
            }
          : { duration: 0.2, ease: rollEase }
      }
      className={
        "pointer-events-none absolute size-[220px] rounded-full bg-[radial-gradient(circle_at_center,rgba(161,122,39,0.78)_0%,rgba(161,122,39,0.34)_27%,rgba(161,122,39,0.09)_54%,transparent_72%)] dark:bg-[radial-gradient(circle_at_center,rgba(235,196,93,0.95)_0%,rgba(195,154,67,0.50)_27%,rgba(195,154,67,0.13)_54%,transparent_72%)] " +
        className
      }
    />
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
      <div className="relative w-full px-px">
        <div
          ref={activityFrameRef}
          className="relative isolate overflow-hidden rounded-[6px] bg-[#D8C49A] p-[2px] shadow-[0_12px_30px_-24px_rgba(118,83,0,0.18)] dark:bg-[#806B3E] dark:shadow-[0_12px_30px_-22px_rgba(0,0,0,0.42)]"
        >
          {!reduceMotion ? (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-[6px]"
            >
              <div className="absolute inset-x-[2px] top-0 h-[2px] overflow-hidden">
                <PerimeterEdgeGlow
                  active={activityFrameInView}
                  axis="x"
                  positions={["0%", "100%", "100%", "0%"]}
                  opacities={[1, 1, 0, 0]}
                  times={[0, 0.22, 0.27, 1]}
                  className="left-0 top-1/2 -translate-x-1/2 -translate-y-1/2"
                />
              </div>

              <div className="absolute inset-y-[2px] right-0 w-[2px] overflow-hidden">
                <PerimeterEdgeGlow
                  active={activityFrameInView}
                  axis="y"
                  positions={["0%", "0%", "100%", "100%", "0%"]}
                  opacities={[0, 1, 1, 0, 0]}
                  times={[0, 0.22, 0.47, 0.52, 1]}
                  className="left-1/2 top-0 -translate-x-1/2 -translate-y-1/2"
                />
              </div>

              <div className="absolute inset-x-[2px] bottom-0 h-[2px] overflow-hidden">
                <PerimeterEdgeGlow
                  active={activityFrameInView}
                  axis="x"
                  positions={["100%", "100%", "100%", "0%", "0%", "100%"]}
                  opacities={[0, 0, 1, 1, 0, 0]}
                  times={[0, 0.47, 0.52, 0.77, 0.82, 1]}
                  className="left-0 top-1/2 -translate-x-1/2 -translate-y-1/2"
                />
              </div>

              <div className="absolute inset-y-[2px] left-0 w-[2px] overflow-hidden">
                <PerimeterEdgeGlow
                  active={activityFrameInView}
                  axis="y"
                  positions={["0%", "0%", "100%", "100%", "0%"]}
                  opacities={[1, 0, 0, 1, 1]}
                  times={[0, 0.02, 0.72, 0.77, 1]}
                  className="left-1/2 top-0 -translate-x-1/2 -translate-y-1/2"
                />
              </div>
            </div>
          ) : null}

          <div
            className={
              "relative z-10 overflow-hidden rounded-[4px] bg-[#F7F3EA] dark:bg-[#1C1B17] " +
              (reduceMotion
                ? "ring-1 ring-inset ring-[#D9C9A6]/45 dark:ring-[#625844]/50"
                : "")
            }
          >
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 7 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{
                duration: reduceMotion ? 0 : 0.42,
                ease: rollEase,
              }}
              className="relative mx-auto flex w-full min-w-0 flex-col items-center gap-3 px-3 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-7 sm:py-3.5 lg:px-10 xl:px-14 2xl:px-16"
            >
              <div className="order-1 flex w-full min-w-0 justify-center sm:order-2 sm:w-auto sm:justify-end">
                <div
                  role="group"
                  aria-label={
                    hasDownloads
                      ? fullDownloadCount + " downloads in the last 7 days"
                      : "Download activity is temporarily unavailable"
                  }
                  className="flex min-w-0 max-w-full flex-wrap items-baseline justify-center gap-x-2.5 gap-y-1 text-center sm:justify-end sm:text-right"
                >
                  {hasDownloads ? (
                    <span
                      title={fullDownloadCount + " downloads"}
                      className="whitespace-nowrap font-mono text-[clamp(1.4rem,6vw,1.8rem)] font-medium leading-none tracking-[-0.075em] text-foreground sm:text-[clamp(1.85rem,3.2vw,2.55rem)]"
                    >
                      <RollingDownloadNumber
                        value={downloadCount}
                        prefersReducedMotion={reduceMotion}
                      />
                    </span>
                  ) : null}

                  <span
                    className="max-w-full text-[10px] font-medium leading-snug tracking-[-0.005em] text-muted min-[380px]:text-[11px] sm:text-[11px]"
                    role={hasDownloads ? undefined : "status"}
                  >
                    {hasDownloads
                      ? "Downloads · last 7 days"
                      : "Download data temporarily unavailable"}
                  </span>
                </div>
              </div>

              <div className="order-2 flex w-full min-w-0 flex-wrap items-center justify-center gap-x-3 gap-y-1 sm:order-1 sm:w-auto sm:justify-start">
                <div className="flex min-w-0 items-center gap-2">
                  <SiNpm
                    size={27}
                    className="h-[22px] w-[22px] shrink-0 text-[#CB3837] sm:h-[27px] sm:w-[27px]"
                    aria-hidden="true"
                  />

                  <div className="flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-0.5">
                    <span className="max-w-[12.5rem] truncate text-[11px] font-semibold tracking-[-0.025em] text-foreground sm:text-[13px]">
                      nextjs-master-setup
                    </span>

                    {npmVersion ? (
                      <span className="shrink-0 font-mono text-[9px] tabular-nums text-muted sm:text-[10px]">
                        v{npmVersion}
                      </span>
                    ) : null}
                  </div>
                </div>

                <a
                  href="https://www.npmjs.com/package/nextjs-master-setup"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View nextjs-master-setup on npm (opens in a new tab)"
                  className="group inline-flex min-h-7 shrink-0 items-center gap-1.5 whitespace-nowrap py-1 text-[10px] font-semibold text-muted transition-colors duration-200 hover:text-brand-primary focus-visible:rounded-[3px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary sm:min-h-8 sm:text-[11px] motion-reduce:transition-none"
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
