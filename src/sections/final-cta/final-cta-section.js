"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { Container } from "@/components/common/container";
import { installCommand } from "./final-cta.data";

export function FinalCtaSection({ npmVersion, downloadCount }) {
  const sectionRef = useRef(null);
  const copyTimerRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const [copyState, setCopyState] = useState("idle");

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const desktopArtworkY = useTransform(scrollYProgress, [0, 0.5, 1], [28, 0, -28]);
  const mobileArtworkY = useTransform(scrollYProgress, [0, 0.5, 1], [14, 0, -14]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  async function handleCopy() {
    if (typeof navigator === "undefined" || !navigator.clipboard?.writeText) {
      setCopyState("failed");
      return;
    }

    try {
      await navigator.clipboard.writeText(installCommand);
      setCopyState("copied");
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => {
        setCopyState("idle");
        copyTimerRef.current = null;
      }, 1800);
    } catch {
      setCopyState("failed");
    }
  }

  const formattedDownloads =
    typeof downloadCount === "number"
      ? new Intl.NumberFormat("en-US").format(downloadCount)
      : null;

  return (
    <section
      ref={sectionRef}
      id="get-started"
      aria-labelledby="cta-heading"
      className="brand-dark-section relative isolate scroll-mt-20 overflow-hidden pt-16 sm:pt-20 lg:pt-24"
    >
      <motion.div
        aria-hidden="true"
        className="cta-art-layer hidden sm:block"
        style={{ y: prefersReduced ? 0 : desktopArtworkY }}
      />
      <motion.div
        aria-hidden="true"
        className="cta-art-layer-mobile sm:hidden"
        style={{ y: prefersReduced ? 0 : mobileArtworkY }}
      />

      <Container className="relative z-10">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-[760px] pb-16 sm:pb-20 lg:pb-24"
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-7 bg-[#C39A43]" aria-hidden="true" />
            <span className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-[#EBC45D]">
              Start building
            </span>
          </div>

          <h2
            id="cta-heading"
            className="max-w-[720px] text-[clamp(2.45rem,5.2vw,4.65rem)] font-semibold leading-[1.02] tracking-[-0.06em] text-[#F2F0E9]"
          >
            Start with the project
            <span className="text-[#EBC45D]"> you actually need.</span>
          </h2>

          <p className="mt-5 max-w-[540px] text-[14px] leading-[1.8] text-[#B6B1A4] sm:text-[15px]">
            Choose your stack, capabilities and structure. Generate a focused
            Next.js foundation, then spend your time building what makes the
            project yours.
          </p>

          <div className="mt-8 max-w-[570px] overflow-hidden rounded-[4px] border border-[#49453B] bg-[#191811]/95">
            <div className="flex items-center justify-between gap-4 border-b border-[#39372D] px-4 py-2.5 sm:px-5">
              <span className="font-mono text-[9px] font-medium uppercase tracking-[0.16em] text-[#8F897C]">
                Run locally
              </span>
              <span className="font-mono text-[9px] text-[#8F897C]">
                npm
              </span>
            </div>
            <div className="flex min-w-0 items-center gap-3 px-3 py-3 sm:px-4 sm:py-3.5">
              <span className="shrink-0 font-mono text-[12px] text-[#EBC45D]" aria-hidden="true">
                $
              </span>
              <code className="min-w-0 flex-1 select-all overflow-x-auto whitespace-nowrap font-mono text-[11px] text-[#F2F0E9] sm:text-[12px]">
                {installCommand}
              </code>
              <button
                type="button"
                onClick={handleCopy}
                aria-label={copyState === "copied" ? "Command copied" : "Copy install command"}
                className="inline-flex size-8 shrink-0 items-center justify-center rounded-[3px] text-[#B6B1A4] transition-colors duration-150 hover:bg-white/[0.06] hover:text-[#EBC45D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EBC45D]"
              >
                {copyState === "copied" ? (
                  <Check size={14} className="text-[#EBC45D]" aria-hidden="true" />
                ) : (
                  <Copy size={14} aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          <div className="mt-2 flex min-h-5 max-w-[570px] flex-wrap items-center justify-between gap-x-4 gap-y-1">
            <p className="text-[10px] text-[#9F998B]" aria-live="polite">
              {copyState === "copied"
                ? "Copied — run the command in your terminal."
                : copyState === "failed"
                  ? "Copy unavailable. Select the command to copy it manually."
                  : "The command runs on your machine, not in this page."}
            </p>
            <a
              href="https://www.npmjs.com/package/nextjs-master-setup"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#EBC45D] transition-colors hover:text-[#F2D98E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EBC45D]"
            >
              View npm package
              <ArrowUpRight size={12} aria-hidden="true" />
            </a>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[10px] text-[#8F897C]">
            <span className="inline-flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-[#9CC6A3]" aria-hidden="true" />
              Published on npm
            </span>
            {npmVersion ? (
              <>
                <span className="text-[#625C4E]" aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">v{npmVersion}</span>
              </>
            ) : null}
            {formattedDownloads !== null ? (
              <>
                <span className="text-[#625C4E]" aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{formattedDownloads}</span>
                <span>downloads in the last 7 days</span>
              </>
            ) : null}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
