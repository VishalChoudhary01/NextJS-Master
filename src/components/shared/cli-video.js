"use client";

import { useCallback, useEffect, useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { cliChapters, cliVideo } from "@/data/media";

function getChapterAtTime(time) {
  let matched = cliChapters[0];

  for (const chapter of cliChapters) {
    if (chapter.time <= time) matched = chapter;
    else break;
  }

  return matched;
}

function formatChapterTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const remainder = seconds % 60;

  return `${String(minutes).padStart(2, "0")}:${String(remainder).padStart(2, "0")}`;
}

/**
 * One native video instance shared by every responsive layout.
 * Chapter links seek the real recording; time updates keep the navigation in sync.
 */
export function CliVideo({ activeChapterId, onChapterChange, seekTo }) {
  const videoRef = useRef(null);
  const frameRef = useRef(null);
  const frameIsInView = useInView(frameRef, { amount: 0.18 });
  const prefersReduced = Boolean(useReducedMotion());
  const lastChapterRef = useRef(cliChapters[0].id);

  const syncChapterFromPlayback = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    const chapter = getChapterAtTime(video.currentTime);
    if (chapter.id === lastChapterRef.current) return;

    lastChapterRef.current = chapter.id;
    onChapterChange?.(chapter.id);
  }, [onChapterChange]);

  useEffect(() => {
    if (!seekTo || !videoRef.current) return;

    const video = videoRef.current;
    const targetChapter =
      cliChapters.find((chapter) => chapter.id === seekTo.chapterId) ??
      getChapterAtTime(seekTo.time);

    const applySeek = () => {
      video.currentTime = seekTo.time;
      lastChapterRef.current = targetChapter.id;
      onChapterChange?.(targetChapter.id);

      const playback = video.play();
      if (playback && typeof playback.catch === "function") {
        playback.catch(() => {
          // A rejected play request still leaves the requested timestamp selected.
          // Native controls remain available for the visitor to start playback.
        });
      }
    };

    if (video.readyState >= 1) {
      applySeek();
      return;
    }

    const handleMetadata = () => applySeek();
    video.addEventListener("loadedmetadata", handleMetadata, { once: true });
    video.load();

    return () => {
      video.removeEventListener("loadedmetadata", handleMetadata);
    };
  }, [onChapterChange, seekTo]);

  const activeChapter =
    cliChapters.find((chapter) => chapter.id === activeChapterId) ??
    cliChapters[0];
  const activeIndex =
    cliChapters.findIndex((chapter) => chapter.id === activeChapter.id) + 1;

  return (
    <div
      ref={frameRef}
      className="relative isolate overflow-hidden rounded-[5px] bg-border-strong/85 p-px shadow-[0_24px_64px_-42px_rgba(0,0,0,0.92)]"
    >
      {!prefersReduced ? (
        <motion.div
          aria-hidden="true"
          initial={{ left: "50%", top: "0%" }}
          animate={
            frameIsInView
              ? {
                  left: ["50%", "100%", "100%", "100%", "50%", "0%", "0%", "0%", "50%"],
                  top: ["0%", "0%", "50%", "100%", "100%", "100%", "50%", "0%", "0%"],
                }
              : { left: "50%", top: "0%" }
          }
          transition={
            frameIsInView
              ? {
                  duration: 12,
                  ease: [0.37, 0, 0.63, 1],
                  repeat: Infinity,
                }
              : { duration: 0.2, ease: [0.22, 1, 0.36, 1] }
          }
          className="pointer-events-none absolute left-1/2 top-0 z-0 size-[220px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(235,196,93,0.98)_0%,rgba(195,154,67,0.55)_27%,rgba(195,154,67,0.14)_54%,transparent_72%)] opacity-90"
        />
      ) : null}

      <div className="relative z-10 overflow-hidden rounded-[4px] bg-[#10100E]">
      <div className="flex min-h-[44px] items-center justify-between gap-4 border-b border-[#302E25] bg-[#191811] px-4 sm:px-5">
        <div className="flex min-w-0 items-center gap-3">
          <span className="size-1.5 shrink-0 rounded-full bg-brand-primary" aria-hidden="true" />
          <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#B6A16D]">
            Recorded CLI
          </span>
          <span className="truncate font-mono text-[10px] text-muted sm:text-[11px]">
            nextjs-master-setup
          </span>
        </div>
        <span className="hidden shrink-0 font-mono text-[9px] uppercase tracking-[0.12em] text-[#777163] sm:inline">
          Original recording
        </span>
      </div>

      <div className="aspect-video bg-black">
        <video
          ref={videoRef}
          controls
          preload="none"
          playsInline
          poster={cliVideo.poster}
          onTimeUpdate={syncChapterFromPlayback}
          onSeeked={syncChapterFromPlayback}
          onEnded={syncChapterFromPlayback}
          className="size-full bg-black object-contain"
          aria-label={cliVideo.label}
        >
          <source src={cliVideo.src} type={cliVideo.type} />
          Your browser does not support the video element.
        </video>
      </div>

      <div className="flex min-h-[42px] flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-[#302E25] bg-[#191811] px-4 py-2 sm:px-5">
        <span
          className="font-mono text-[9px] uppercase tracking-[0.13em] text-[#8F897A]"
          aria-live="polite"
        >
          Chapter {String(activeIndex).padStart(2, "0")} / {String(cliChapters.length).padStart(2, "0")}
          <span className="mx-2 text-[#514B3C]">·</span>
          {formatChapterTime(activeChapter.time)}
        </span>
        <span className="text-[11px] font-medium text-[#D8D2C4]">
          {activeChapter.label}
        </span>
      </div>
      </div>
    </div>
  );
}
