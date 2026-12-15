"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/common/container";
import { CommandBlock } from "./command-block";
import { FrameworkAssembly } from "./framework-assembly";

const revealEase = [0.22, 1, 0.36, 1];

export function FinalCtaSection({ npmVersion, downloadCount }) {
  const sectionRef = useRef(null);
  const prefersReduced = Boolean(useReducedMotion());

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const artworkYValue = useTransform(scrollYProgress, [0, 0.5, 1], [14, 0, -14]);
  const artworkY = useSpring(artworkYValue, {
    stiffness: 86,
    damping: 25,
    mass: 0.5,
  });

  const formattedDownloads =
    typeof downloadCount === "number"
      ? new Intl.NumberFormat("en-US").format(downloadCount)
      : null;

  return (
    <section
      ref={sectionRef}
      id="get-started"
      aria-labelledby="cta-heading"
      className="relative isolate scroll-mt-20 overflow-hidden bg-[#14130F] bg-[radial-gradient(ellipse_at_78%_46%,rgba(195,154,67,0.105),transparent_56%),linear-gradient(180deg,#14130F_0%,#171610_100%)] pt-16 text-[#F2F0E9] sm:pt-20 lg:pt-24"
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 top-[-12%] z-0 h-[430px] w-[430px] opacity-55 sm:-right-16 sm:top-[-18%] sm:h-[580px] sm:w-[580px] lg:right-[-3%] lg:top-[-21%] lg:h-[700px] lg:w-[700px]"
        style={{ y: prefersReduced ? 0 : artworkY }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_58%_48%,rgba(195,154,67,0.13),transparent_62%)]" />
        <FrameworkAssembly prefersReduced={prefersReduced} />
      </motion.div>

      <Container className="relative z-10">
        <div className="grid items-center gap-10 pb-16 sm:gap-12 sm:pb-20 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] lg:gap-14 lg:pb-24">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.58, ease: revealEase }}
            className="relative z-10 max-w-[560px]"
          >
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-7 bg-[#C39A43]" aria-hidden="true" />
              <span className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-[#EBC45D]">
                Start building
              </span>
            </div>

            <h2
              id="cta-heading"
              className="max-w-[560px] text-[clamp(2.45rem,5.1vw,4.35rem)] font-semibold leading-[1.02] tracking-[-0.06em] text-[#F2F0E9]"
            >
              Start with the project
              <span className="text-[#EBC45D]"> you actually need.</span>
            </h2>

            <p className="mt-5 max-w-[490px] text-[14px] leading-[1.85] text-[#B6B1A4] sm:text-[15px]">
              Choose your stack, capabilities and structure. Generate a focused
              Next.js foundation, then spend your time building what makes the
              project yours.
            </p>

            <motion.a
              href="https://www.npmjs.com/package/nextjs-master-setup"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={prefersReduced ? undefined : { x: 3, color: "#F2D98E" }}
              whileTap={prefersReduced ? undefined : { scale: 0.98 }}
              className="mt-7 inline-flex items-center gap-2 border-b border-[#8F7138]/70 pb-1.5 text-[12px] font-medium text-[#EBC45D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EBC45D]"
            >
              View the package on npm
              <ArrowUpRight size={13} aria-hidden="true" />
            </motion.a>

            <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-[10px] text-[#8F897C]">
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

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18, scale: 0.985 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.24 }}
            transition={{ duration: 0.72, delay: prefersReduced ? 0 : 0.1, ease: revealEase }}
            className="relative z-10 min-w-0 lg:pl-1"
          >
            <CommandBlock />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
