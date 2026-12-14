"use client";

import { motion, useReducedMotion } from "motion/react";
import { SiNpm } from "react-icons/si";
import { ExternalLink } from "lucide-react";
import { Container } from "@/components/common/container";

const numberFormat = new Intl.NumberFormat("en-US");
const compactNumberFormat = new Intl.NumberFormat("en-US", {
  notation: "compact",
  maximumFractionDigits: 1,
});

export function NpmActivitySection({ npmVersion = null, downloadCount = null }) {
  const prefersReducedMotion = useReducedMotion();
  const hasDownloads =
    typeof downloadCount === "number" &&
    Number.isFinite(downloadCount) &&
    downloadCount >= 0;

  const fullDownloadCount = hasDownloads
    ? numberFormat.format(downloadCount)
    : null;
  const compactDownloadCount = hasDownloads
    ? compactNumberFormat.format(downloadCount)
    : null;

  return (
    <section
      aria-label="npm package and download activity"
      className="border-y border-border/70 bg-surface py-4 sm:py-[18px]"
    >
      <Container>
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 5 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex min-w-0 items-center gap-3">
            <SiNpm
              size={38}
              className="shrink-0 text-[#CB3837]"
              aria-hidden="true"
            />

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                <span className="truncate text-[12px] font-semibold tracking-[-0.015em] text-foreground">
                  nextjs-master-setup
                </span>
                {npmVersion ? (
                  <span className="font-mono text-[10px] tabular-nums text-muted">
                    v{npmVersion}
                  </span>
                ) : null}
              </div>
              <p className="mt-0.5 text-[10px] leading-none text-muted">
                Published on npm
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-3 sm:gap-x-5">
            <div
              role="group"
              className="flex items-baseline gap-2"
              aria-label={
                hasDownloads
                  ? fullDownloadCount + " downloads in the last 7 days"
                  : "Download activity is temporarily unavailable"
              }
            >
              {hasDownloads ? (
                <>
                  <span
                    className="font-mono text-[13px] font-semibold tabular-nums tracking-[-0.025em] text-foreground"
                    title={fullDownloadCount + " downloads"}
                    aria-hidden="true"
                  >
                    {compactDownloadCount}
                  </span>
                  <span className="text-[10px] text-muted">
                    downloads · last 7 days
                  </span>
                </>
              ) : (
                <span className="text-[10px] text-muted" role="status">
                  Live download data temporarily unavailable
                </span>
              )}
            </div>

            <span
              aria-hidden="true"
              className="hidden h-5 w-px bg-border sm:block"
            />

            <a
              href="https://www.npmjs.com/package/nextjs-master-setup"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View nextjs-master-setup on npm (opens in a new tab)"
              className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-brand-primary transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
            >
              View package
              <ExternalLink size={11} aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
