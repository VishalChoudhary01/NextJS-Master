"use client";

import { useState, useCallback } from "react";
import { useReducedMotion, motion } from "motion/react";
import { Container } from "@/components/common/container";
import { CliVideo } from "@/components/shared/cli-video";
import { cliChapters } from "@/data/media";
import { ProofHeader } from "./proof-header";
import { ChapterList } from "./chapter-list";
import { TrustLines } from "./trust-lines";

/* ── Motion variants — §25 ───────────────────────────────── */

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

/* §25: video — ~120ms delay, 450–550ms */
const videoIn = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.12 },
  },
};

/* ── Main component ──────────────────────────────────────── */

export function ProofSection() {
  const prefersReduced = useReducedMotion();
  const [activeChapterId, setActiveChapterId] = useState(cliChapters[0].id);
  const [seekTarget, setSeekTarget] = useState(null);

  const handleChapterChange = useCallback((id) => {
    setActiveChapterId(id);
  }, []);

  const handleSeek = useCallback((ch) => {
    setSeekTarget({ time: ch.time });
  }, []);

  return (
    <section
      aria-labelledby="real-run-title"
      className="brand-dark-section relative scroll-mt-20 overflow-hidden bg-background py-14 sm:py-16 lg:py-20"
    >
      <Container>
        <ProofHeader prefersReduced={prefersReduced} />

        {/* ═══════════════════════════════════════════════
            DESKTOP — §48D: chapters (35-40%) + video (60-65%)
           ═══════════════════════════════════════════════ */}
        <div className="hidden lg:grid lg:grid-cols-12 lg:gap-8">
          {/* Left — Chapter list (35-40%) — §48E, §48F */}
          <motion.div
            variants={stagger}
            initial={prefersReduced ? "visible" : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="col-span-5 flex flex-col justify-center"
          >
            <ChapterList
              activeId={activeChapterId}
              onSeek={handleSeek}
              variant="desktop"
            />

            {/* Trust line — §48C */}
            <motion.div
              variants={fadeUp}
              initial={prefersReduced ? "visible" : "hidden"}
              whileInView="visible"
              viewport={{ once: true }}
              className="mt-6"
            >
              <TrustLines size="lg" />
            </motion.div>
          </motion.div>

          {/* Right — Video (60-65%) — §48G */}
          <motion.div
            variants={videoIn}
            initial={prefersReduced ? "visible" : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="col-span-7"
          >
            <CliVideo onChapterChange={handleChapterChange} seekTo={seekTarget} />
          </motion.div>
        </div>

        {/* ═══════════════════════════════════════════════
            TABLET — §48N: video → chapter strip
           ═══════════════════════════════════════════════ */}
        <div className="hidden md:block lg:hidden">
          <motion.div
            variants={videoIn}
            initial={prefersReduced ? "visible" : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <CliVideo onChapterChange={handleChapterChange} seekTo={seekTarget} />
          </motion.div>

          {/* Chapter strip — §48N */}
          <motion.div
            variants={stagger}
            initial={prefersReduced ? "visible" : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-6"
          >
            <ChapterList
              activeId={activeChapterId}
              onSeek={handleSeek}
              variant="horizontal-strip"
            />
          </motion.div>

          {/* Trust line */}
          <motion.div
            variants={fadeUp}
            initial={prefersReduced ? "visible" : "hidden"}
            whileInView="visible"
            viewport={{ once: true }}
            className="mt-5"
          >
            <TrustLines />
          </motion.div>
        </div>

        {/* ═══════════════════════════════════════════════
            MOBILE — §48O: stacked vertical
           ═══════════════════════════════════════════════ */}
        <div className="md:hidden">
          <motion.div
            variants={videoIn}
            initial={prefersReduced ? "visible" : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <CliVideo onChapterChange={handleChapterChange} seekTo={seekTarget} />
          </motion.div>

          {/* Chapter list — §48O, §48P */}
          <motion.div
            variants={stagger}
            initial={prefersReduced ? "visible" : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-5"
          >
            <ChapterList
              activeId={activeChapterId}
              onSeek={handleSeek}
              variant="horizontal-strip"
            />
          </motion.div>

          {/* Trust line — §48C */}
          <motion.div
            variants={fadeUp}
            initial={prefersReduced ? "visible" : "hidden"}
            whileInView="visible"
            viewport={{ once: true }}
            className="mt-4"
          >
            <TrustLines />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
