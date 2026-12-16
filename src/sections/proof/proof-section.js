"use client";

import { useCallback, useState } from "react";
import { useReducedMotion, motion } from "motion/react";
import { Container } from "@/components/common/container";
import { CliVideo } from "@/components/shared/cli-video";
import { cliChapters } from "@/data/media";
import { ProofHeader } from "./proof-header";
import { ChapterList } from "./chapter-list";
import { TrustLines } from "./trust-lines";

const reveal = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.46, ease: [0.22, 1, 0.36, 1] },
  },
};

export function ProofSection() {
  const prefersReduced = useReducedMotion();
  const [activeChapterId, setActiveChapterId] = useState(cliChapters[0].id);
  const [seekTarget, setSeekTarget] = useState(null);

  const handleChapterChange = useCallback((id) => {
    setActiveChapterId(id);
  }, []);

  const handleSeek = useCallback((chapter) => {
    setActiveChapterId(chapter.id);
    setSeekTarget({ time: chapter.time, chapterId: chapter.id });
  }, []);

  return (
    <section
      aria-labelledby="real-run-title"
      className="dark relative isolate scroll-mt-20 overflow-hidden bg-background py-16 text-foreground sm:py-20 lg:py-24"
    >
      <motion.div
        aria-hidden="true"
        initial={prefersReduced ? false : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{
          duration: 0.75,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_50%_34%,rgba(195,154,67,0.105),transparent_62%),radial-gradient(ellipse_at_58%_88%,rgba(120,115,100,0.075),transparent_44%),radial-gradient(ellipse_at_50%_48%,transparent_40%,rgba(0,0,0,0.26)_100%)] bg-no-repeat md:bg-[radial-gradient(ellipse_at_43%_40%,rgba(195,154,67,0.12),transparent_58%),radial-gradient(ellipse_at_54%_91%,rgba(120,115,100,0.08),transparent_42%),radial-gradient(ellipse_at_50%_48%,transparent_40%,rgba(0,0,0,0.26)_100%)] lg:bg-[radial-gradient(ellipse_at_34%_46%,rgba(195,154,67,0.14),transparent_54%),radial-gradient(ellipse_at_52%_92%,rgba(120,115,100,0.085),transparent_42%),radial-gradient(ellipse_at_50%_48%,transparent_42%,rgba(0,0,0,0.28)_100%)]"
      />
      <Container className="relative z-10">
        <ProofHeader prefersReduced={prefersReduced} />

        <div className="grid min-w-0 gap-7 lg:grid-cols-[minmax(0,1fr)_19rem] lg:items-start lg:gap-9">
          <motion.div
            variants={reveal}
            initial={prefersReduced ? "visible" : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.18 }}
            className="min-w-0"
          >
            <CliVideo
              activeChapterId={activeChapterId}
              onChapterChange={handleChapterChange}
              seekTo={seekTarget}
            />
          </motion.div>

          <motion.aside
            variants={reveal}
            initial={prefersReduced ? "visible" : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.18 }}
            transition={{ delay: prefersReduced ? 0 : 0.08 }}
            className="min-w-0"
          >
            <div className="mb-3 flex items-center justify-between gap-3 border-b border-[#39372D] pb-3">
              <h3 className="text-[10px] font-semibold uppercase tracking-[0.19em] text-brand-primary">
                In this recording
              </h3>
              <span className="font-mono text-[10px] tabular-nums text-[#8F897A]">
                {String(cliChapters.length).padStart(2, "0")} CHAPTERS
              </span>
            </div>

            <ChapterList
              activeId={activeChapterId}
              onSeek={handleSeek}
              variant="responsive"
            />

            <div className="mt-4 border-t border-[#39372D] pt-4">
              <TrustLines />
            </div>
          </motion.aside>
        </div>
      </Container>
    </section>
  );
}
