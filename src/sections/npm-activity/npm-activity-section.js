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
        {/* The halo sits outside the frame, so the light reads as a perimeter. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-[7px] rounded-[11px] bg-[conic-gradient(from_20deg,rgba(194,151,67,0.42),rgba(194,151,67,0.08)_24%,rgba(194,151,67,0.3)_48%,rgba(194,151,67,0.06)_72%,rgba(194,151,67,0.38))] opacity-55 blur-[13px] dark:bg-[conic-gradient(from_20deg,rgba(235,196,93,0.48),rgba(195,154,67,0.08)_24%,rgba(235,196,93,0.34)_48%,rgba(195,154,67,0.07)_72%,rgba(235,196,93,0.44))] dark:opacity-70"
        />

        <div className="relative isolate rounded-[6px] bg-[linear-gradient(115deg,#8A672E_0%,#C9A65D_24%,#977239_54%,#D9BC75_78%,#8E6A31_100%)] p-[2px] shadow-[0_0_0_1px_rgba(157,119,48,0.24),0_0_18px_rgba(157,119,48,0.2)] dark:bg-[linear-gradient(115deg,#9B7536_0%,#D8B66A_24%,#A47C39_54%,#E8C979_78%,#9C7435_100%)] dark:shadow-[0_0_0_1px_rgba(235,196,93,0.28),0_0_20px_rgba(235,196,93,0.24)]">
          {/* A masked conic highlight keeps the moving light on the 2px border only. */}
          <motion.div
            aria-hidden="true"
            initial={false}
            animate={
              reduceMotion
                ? { "--edge-angle": "0deg" }
                : { "--edge-angle": "360deg" }
            }
            transition={
              reduceMotion
                ? { duration: 0 }
                : {
                    duration: 14,
                    ease: "linear",
                    repeat: Infinity,
                  }
            }
            className="pointer-events-none absolute inset-0 z-20 rounded-[6px] p-[2px] bg-[conic-gradient(from_var(--edge-angle),rgba(255,235,179,0.08)_0deg,rgba(255,235,179,0.12)_245deg,rgba(255,246,211,0.98)_278deg,rgba(255,255,238,0.78)_287deg,rgba(255,235,179,0.12)_307deg,rgba(255,235,179,0.08)_360deg)] dark:bg-[conic-gradient(from_var(--edge-angle),rgba(255,224,155,0.1)_0deg,rgba(255,224,155,0.14)_245deg,rgba(255,242,194,1)_278deg,rgba(255,255,230,0.86)_287deg,rgba(255,224,155,0.14)_307deg,rgba(255,224,155,0.1)_360deg)]"
            style={{
              "--edge-angle": "0deg",
              mask:
                "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
              maskComposite: "exclude",
              WebkitMaskComposite: "xor",
            }}
          />

          {/* Small points of light travel around the frame; disabled for reduced motion. */}
          {!reduceMotion ? (
            <>
              <motion.span
                aria-hidden="true"
                initial={false}
                animate={{
                  left: [
                    "2px",
                    "calc(100% - 2px)",
                    "calc(100% - 2px)",
                    "2px",
                    "2px",
                  ],
                  top: [
                    "2px",
                    "2px",
                    "calc(100% - 2px)",
                    "calc(100% - 2px)",
                    "2px",
                  ],
                }}
                transition={{
                  duration: 16,
                  ease: "linear",
                  repeat: Infinity,
                }}
                className="pointer-events-none absolute z-30 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FFF3C7] shadow-[0_0_5px_2px_rgba(255,226,151,0.82)]"
              />
              <motion.span
                aria-hidden="true"
                initial={false}
                animate={{
                  left: [
                    "calc(100% - 2px)",
                    "2px",
                    "2px",
                    "calc(100% - 2px)",
                    "calc(100% - 2px)",
                  ],
                  top: [
                    "2px",
                    "2px",
                    "calc(100% - 2px)",
                    "calc(100% - 2px)",
                    "2px",
                  ],
                }}
                transition={{
                  duration: 21,
                  delay: 4.5,
                  ease: "linear",
                  repeat: Infinity,
                }}
                className="pointer-events-none absolute z-30 size-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FFE8A8] shadow-[0_0_4px_2px_rgba(255,218,132,0.72)]"
              />
            </>
          ) : null}

          {/* Opaque inner surface prevents the lighting from tinting the content area. */}
          <div className="relative z-10 rounded-[4px] bg-[#F4F0E7] dark:bg-[#171715]">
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
