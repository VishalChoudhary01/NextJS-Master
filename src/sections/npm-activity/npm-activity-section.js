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
      className="relative isolate w-full overflow-hidden bg-background py-4 sm:py-5"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Top edge: the primary warm brass highlight. */}
        <motion.div
          initial={false}
          animate={
            reduceMotion
              ? { x: "0%" }
              : { x: ["-2%", "2%", "-2%"] }
          }
          transition={
            reduceMotion
              ? { duration: 0 }
              : {
                  duration: 17,
                  ease: "easeInOut",
                  repeat: Infinity,
                }
          }
          className="absolute -top-px left-1/2 h-[88px] w-[170%] -translate-x-1/2 bg-[radial-gradient(ellipse_72%_100%_at_50%_0%,rgba(161,122,39,0.3)_0%,rgba(161,122,39,0.14)_38%,rgba(161,122,39,0.045)_68%,transparent_100%)] dark:bg-[radial-gradient(ellipse_72%_100%_at_50%_0%,rgba(235,196,93,0.34)_0%,rgba(195,154,67,0.16)_38%,rgba(195,154,67,0.05)_68%,transparent_100%)]"
        />

        {/* Bottom edge: slightly softer than the top highlight. */}
        <motion.div
          initial={false}
          animate={
            reduceMotion
              ? { x: "0%" }
              : { x: ["2%", "-2%", "2%"] }
          }
          transition={
            reduceMotion
              ? { duration: 0 }
              : {
                  duration: 19,
                  delay: 1.2,
                  ease: "easeInOut",
                  repeat: Infinity,
                }
          }
          className="absolute -bottom-px left-1/2 h-[88px] w-[170%] -translate-x-1/2 bg-[radial-gradient(ellipse_72%_100%_at_50%_100%,rgba(161,122,39,0.26)_0%,rgba(161,122,39,0.12)_38%,rgba(161,122,39,0.04)_68%,transparent_100%)] dark:bg-[radial-gradient(ellipse_72%_100%_at_50%_100%,rgba(235,196,93,0.3)_0%,rgba(195,154,67,0.14)_38%,rgba(195,154,67,0.045)_68%,transparent_100%)]"
        />

        {/* Side edges: restrained light to complete the 360-degree treatment. */}
        <motion.div
          initial={false}
          animate={
            reduceMotion
              ? { y: "0%" }
              : { y: ["-1.5%", "1.5%", "-1.5%"] }
          }
          transition={
            reduceMotion
              ? { duration: 0 }
              : {
                  duration: 21,
                  ease: "easeInOut",
                  repeat: Infinity,
                }
          }
          className="absolute -left-px top-1/2 h-[160%] w-16 -translate-y-1/2 bg-[radial-gradient(ellipse_100%_100%_at_0%_50%,rgba(161,122,39,0.075)_0%,rgba(161,122,39,0.03)_44%,transparent_100%)] dark:bg-[radial-gradient(ellipse_100%_100%_at_0%_50%,rgba(235,196,93,0.09)_0%,rgba(195,154,67,0.035)_44%,transparent_100%)]"
        />

        <motion.div
          initial={false}
          animate={
            reduceMotion
              ? { y: "0%" }
              : { y: ["1.5%", "-1.5%", "1.5%"] }
          }
          transition={
            reduceMotion
              ? { duration: 0 }
              : {
                  duration: 23,
                  delay: 1.4,
                  ease: "easeInOut",
                  repeat: Infinity,
                }
          }
          className="absolute -right-px top-1/2 h-[160%] w-16 -translate-y-1/2 bg-[radial-gradient(ellipse_100%_100%_at_100%_50%,rgba(161,122,39,0.07)_0%,rgba(161,122,39,0.028)_44%,transparent_100%)] dark:bg-[radial-gradient(ellipse_100%_100%_at_100%_50%,rgba(235,196,93,0.085)_0%,rgba(195,154,67,0.032)_44%,transparent_100%)]"
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-primary/55 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-brand-primary/45 to-transparent"
      />

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 7 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{
          duration: reduceMotion ? 0 : 0.42,
          ease: rollEase,
        }}
        className="relative mx-auto flex w-full max-w-[1600px] min-w-0 flex-col gap-3.5 px-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-7 lg:px-10 xl:px-14 2xl:px-16"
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
    </section>
  );
}
