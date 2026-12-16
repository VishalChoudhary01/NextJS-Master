"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { ArrowUpRight, Terminal } from "lucide-react";
import { SectionEyebrow } from "@/components/shared/section-eyebrow";
import { SiNpm } from "react-icons/si";
import { Container } from "@/components/common/container";
import { CommandBlock } from "./command-block";
import { BrandGradientText } from "@/components/shared/brand-gradient-text";
import { FoundationFlowArtwork } from "./foundation-flow-artwork";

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
    typeof downloadCount === "number" && Number.isFinite(downloadCount)
      ? new Intl.NumberFormat("en-US").format(downloadCount)
      : null;

  return (
    <section
      ref={sectionRef}
      id="get-started"
      aria-labelledby="cta-heading"
      className="relative isolate scroll-mt-20 overflow-hidden bg-[#14130F] bg-[radial-gradient(ellipse_at_78%_46%,rgba(195,154,67,0.095),transparent_58%),linear-gradient(180deg,#14130F_0%,#171610_100%)] pt-16 text-[#F2F0E9] sm:pt-20 lg:pt-24"
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[22rem] top-[-5rem] z-0 h-[570px] w-[760px] opacity-35 sm:-right-[19rem] sm:top-[-7rem] sm:h-[700px] sm:w-[900px] lg:-right-[10rem] lg:top-[-9rem] lg:h-[820px] lg:w-[960px] lg:opacity-60"
        style={{ y: prefersReduced ? 0 : artworkY }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_48%,rgba(195,154,67,0.11),transparent_65%)]" />
        <FoundationFlowArtwork prefersReduced={prefersReduced} />
      </motion.div>

      <Container className="relative z-10">
        <div className="grid items-center gap-10 pb-16 sm:gap-12 sm:pb-20 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-12 lg:pb-24">
          <motion.div
            initial={prefersReduced ? false : "hidden"}
            whileInView={prefersReduced ? undefined : "visible"}
            viewport={{ once: true, amount: 0.2 }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.12, delayChildren: 0.04 } },
            }}
            className="relative z-10 max-w-[680px]"
          >
            <SectionEyebrow
              icon={Terminal}
              label="Start building"
              tone="inverse"
              variants={{
                hidden: { opacity: 0, x: -8 },
                visible: {
                  opacity: 1,
                  x: 0,
                  transition: { duration: 0.42, ease: revealEase },
                },
              }}
              className="mb-5"
            />

            <h2
              id="cta-heading"
              className="max-w-[680px] text-[clamp(2.35rem,4.35vw,3.9rem)] font-semibold leading-[1.02] tracking-[-0.06em] text-[#F2F0E9]"
            >
              <motion.span
                variants={{
                  hidden: { opacity: 0, y: 18, filter: "blur(5px)" },
                  visible: {
                    opacity: 1,
                    y: 0,
                    filter: "blur(0px)",
                    transition: { duration: 0.76, ease: revealEase },
                  },
                }}
                className="block"
              >
                <span className="block">Start with the project</span>
                <span className="mt-0.5 block">
                  <BrandGradientText>you actually need.</BrandGradientText>
                </span>
              </motion.span>
            </h2>

            <motion.p
              variants={{
                hidden: { opacity: 0, y: 10 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.52, ease: revealEase } },
              }}
              className="mt-5 max-w-[540px] text-[14px] leading-[1.85] text-[#B6B1A4] sm:text-[15px]"
            >
              Choose your stack, capabilities and structure. Generate a focused
              Next.js foundation, then spend your time building what makes the
              project yours.
            </motion.p>

            <motion.a
              href="https://www.npmjs.com/package/nextjs-master-setup"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View nextjs-master-setup on npm (opens in a new tab)"
              variants={{
                hidden: { opacity: 0, y: 10 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.48, ease: revealEase } },
              }}
              whileHover={prefersReduced ? undefined : { y: -1 }}
              whileTap={prefersReduced ? undefined : { scale: 0.995 }}
              className="group relative mt-7 flex w-full max-w-[520px] items-center gap-3 overflow-hidden rounded-[4px] border border-[#625C4E]/60 bg-[linear-gradient(112deg,rgba(34,32,26,0.88)_0%,rgba(25,24,19,0.92)_58%,rgba(20,19,15,0.92)_100%)] px-3.5 py-3 text-left shadow-[0_12px_30px_-26px_rgba(0,0,0,0.86)] transition-[border-color,box-shadow,background-color] duration-300 hover:border-[#8F7136]/80 hover:shadow-[0_16px_34px_-27px_rgba(0,0,0,0.95)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EBC45D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#14130F] motion-reduce:transform-none motion-reduce:transition-none sm:gap-3.5"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-[#EBC45D]/50 to-transparent opacity-65 transition-opacity duration-300 group-hover:opacity-100"
              />

              <motion.span
                initial={prefersReduced ? false : { opacity: 0, scale: 0.84, rotate: -7 }}
                whileInView={prefersReduced ? undefined : { opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ type: "spring", stiffness: 220, damping: 18, delay: prefersReduced ? 0 : 0.18 }}
                className="inline-flex size-8 shrink-0 items-center justify-center"
              >
                <SiNpm size={30} className="text-[#CB3837]" aria-hidden="true" />
              </motion.span>

              <span className="min-w-0 flex-1">
                <span className="mb-1 block font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-[#C9B991]">
                  NPM PACKAGE
                </span>
                <span className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="truncate text-[12px] font-semibold tracking-[-0.015em] text-[#F2F0E9] sm:text-[13px]">
                    nextjs-master-setup
                  </span>
                  {npmVersion ? (
                    <span className="rounded-[2px] border border-[#625C4E]/75 bg-[#10100E]/55 px-1.5 py-[2px] font-mono text-[9px] tabular-nums text-[#D4C59F]">
                      v{npmVersion}
                    </span>
                  ) : null}
                </span>
                <span className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[10px] leading-relaxed text-[#9F998B]">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="size-1.5 rounded-full bg-[#A17A27]" aria-hidden="true" />
                    Published
                  </span>
                  {formattedDownloads !== null ? (
                    <>
                      <span className="text-[#625C4E]" aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums text-[#D4C59F]">
                        {formattedDownloads}
                      </span>
                      <span>downloads · last 7 days</span>
                    </>
                  ) : null}
                </span>
              </span>

              <motion.span
                whileHover={prefersReduced ? undefined : { x: 3, y: -1 }}
                transition={{ duration: 0.22, ease: revealEase }}
                className="ml-1 grid size-8 shrink-0 place-items-center text-[#AFA58D] transition-colors duration-200 group-hover:text-[#EBC45D]"
              >
                <ArrowUpRight size={16} aria-hidden="true" />
              </motion.span>
            </motion.a>
          </motion.div>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 22, scale: 0.975, filter: "blur(5px)" }}
            whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.24 }}
            transition={{ duration: 0.82, delay: prefersReduced ? 0 : 0.14, ease: revealEase }}
            className="relative z-10 min-w-0 lg:pl-1"
          >
            <CommandBlock />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
