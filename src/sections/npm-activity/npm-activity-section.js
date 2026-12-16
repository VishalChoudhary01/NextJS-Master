"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";
import { SiNpm } from "react-icons/si";
import { ExternalLink } from "lucide-react";
import { Container } from "@/components/common/container";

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
      className="inline-flex items-baseline font-mono tabular-nums"
    >
      {Array.from(formattedValue, (character, index) => {
        if (!/\\d/.test(character)) {
          return (
            <span key={`separator-${index}`} className="inline-block">
              {character}
            </span>
          );
        }

        const digit = Number(character);

        return (
          <span
            key={`digit-${index}`}
            className="inline-block h-[1em] overflow-hidden align-bottom"
          >
            <motion.span
              initial={{ y: "0em" }}
              animate={{
                y: shouldReveal ? `-${digit}em` : "0em",
              }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.88,
                delay: prefersReducedMotion
                  ? 0
                  : shouldReveal
                    ? 0.24 + index * 0.045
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
      className="relative isolate overflow-hidden border-y border-border/80 bg-surface py-5 sm:py-6"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-primary/35 to-transparent"
      />

      <Container>
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.52,
            ease: rollEase,
          }}
          className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8"
        >
          <div className="flex min-w-0 items-center gap-3.5 sm:gap-4">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-[4px] border border-border/80 bg-surface-raised shadow-[0_5px_18px_-14px_rgba(20,19,15,0.32)] sm:size-[52px]">
              <SiNpm
                size={38}
                className="text-[#CB3837]"
                aria-hidden="true"
              />
            </span>

            <div className="min-w-0">
              <p className="mb-1 font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-muted">
                Package release
              </p>
              <div className="flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-1">
                <span className="truncate text-[13px] font-semibold tracking-[-0.025em] text-foreground sm:text-sm">
                  nextjs-master-setup
                </span>
                {npmVersion ? (
                  <span className="inline-flex rounded-[3px] border border-border/80 bg-surface-raised px-1.5 py-0.5 font-mono text-[9px] tabular-nums text-muted">
                    v{npmVersion}
                  </span>
                ) : null}
              </div>
              <p className="mt-1 text-[10px] leading-[1.4] text-muted">
                Published and available on npm
              </p>
            </div>
          </div>

          <div className="flex min-w-0 items-center justify-between gap-4 border-t border-border/75 pt-4 sm:justify-end sm:gap-6 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0 lg:gap-8">
            <div
              role="group"
              aria-label={
                hasDownloads
                  ? fullDownloadCount + " downloads in the last 7 days"
                  : "Download activity is temporarily unavailable"
              }
              className="min-w-0"
            >
              {hasDownloads ? (
                <>
                  <p className="mb-1.5 flex items-center gap-2 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-muted">
                    <span
                      aria-hidden="true"
                      className="size-1.5 rounded-full bg-brand-verified"
                    />
                    Downloads · last 7 days
                  </p>
                  <div className="flex items-baseline gap-2.5 sm:gap-3">
                    <span
                      title={fullDownloadCount + " downloads"}
                      className="font-mono text-[clamp(2.5rem,4.4vw,3.65rem)] font-medium leading-[0.92] tracking-[-0.075em] text-foreground"
                    >
                      <RollingDownloadNumber
                        value={downloadCount}
                        prefersReducedMotion={Boolean(prefersReducedMotion)}
                      />
                    </span>
                    <span className="mb-1 text-[10px] font-medium text-muted sm:text-[11px]">
                      downloads
                    </span>
                  </div>
                </>
              ) : (
                <>
                  <p className="mb-1.5 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-muted">
                    Downloads · last 7 days
                  </p>
                  <p className="text-[12px] text-muted" role="status">
                    Live download data temporarily unavailable
                  </p>
                </>
              )}
            </div>

            <a
              href="https://www.npmjs.com/package/nextjs-master-setup"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View nextjs-master-setup on npm (opens in a new tab)"
              className="group inline-flex min-h-10 shrink-0 items-center gap-2 rounded-[3px] border border-border-strong/80 bg-surface-raised px-3 py-2 text-[10px] font-semibold text-foreground shadow-[0_5px_16px_-14px_rgba(20,19,15,0.35)] transition-[border-color,background-color,color,transform] duration-200 hover:-translate-y-0.5 hover:border-brand-primary/60 hover:bg-background hover:text-brand-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface motion-reduce:transform-none motion-reduce:transition-none sm:px-3.5"
            >
              View on npm
              <ExternalLink
                size={12}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none motion-reduce:transition-none"
              />
            </a>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
