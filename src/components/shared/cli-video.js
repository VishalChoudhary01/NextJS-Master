"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { cliChapters, cliVideo } from "@/data/media";

/**
 * Shared CLI video player — §48G, §48H, §48J, §48L, §48T.
 *
 * - Native browser controls only (no custom play overlay)
 * - Chapter sync via timeupdate (§48L): update only on chapter change
 * - Current chapter indicator bar (§48D, §48P)
 * - poster-first, preload="none", no autoplay (§48T)
 *
 * @param {{ onChapterChange?: (id: string) => void, seekTo?: { time: number } | null }} props
 */
export function CliVideo({ onChapterChange, seekTo }) {
  const videoRef = useRef(null);
  const [activeChapterId, setActiveChapterId] = useState(cliChapters[0].id);
  /* ── Chapter sync — §48L ──────────────────────────── */
  const lastChapterRef = useRef(cliChapters[0].id);

  const handleTimeUpdate = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;

    const t = v.currentTime;
    // Find the latest chapter where chapter.time <= currentTime
    let matched = cliChapters[0];
    for (const ch of cliChapters) {
      if (ch.time <= t) matched = ch;
    }

    // Only update React state when chapter actually changes — §48L perf rule
    if (matched.id !== lastChapterRef.current) {
      lastChapterRef.current = matched.id;
      setActiveChapterId(matched.id);
      onChapterChange?.(matched.id);
    }
  }, [onChapterChange]);

  /* ── External seek — §48B: chapter list triggers seek ── */
  useEffect(() => {
    if (!seekTo || !videoRef.current) return;

    videoRef.current.currentTime = seekTo.time;
    videoRef.current.play().catch(() => {
      // §48B: "If the browser blocks programmatic playback,
      // keep the requested time and let the visitor press play."
    });
  }, [seekTo]);

  /* ── Active chapter for indicator ──────────────────── */
  const activeChapter =
    cliChapters.find((ch) => ch.id === activeChapterId) || cliChapters[0];
  const activeIndex =
    cliChapters.findIndex((ch) => ch.id === activeChapterId) + 1;

  return (
    <div className="overflow-hidden rounded-[6px] border border-border/50 bg-surface-raised shadow-[0_4px_24px_rgba(0,0,0,0.06)] dark:shadow-[0_4px_24px_rgba(0,0,0,0.2)]">
      {/* ── Top bar — sleek minimal chrome ────────── */}
      <div className="flex items-center gap-2 border-b border-border/30 bg-surface/40 px-4 py-2">
        <span className="size-2 rounded-full bg-[#ff5f57]/60" />
        <span className="size-2 rounded-full bg-[#febc2e]/60" />
        <span className="size-2 rounded-full bg-[#28c840]/60" />
        <span className="ml-2 text-[10px] font-medium tracking-[0.08em] text-muted/40">
          nextjs-master-setup
        </span>
      </div>

      {/* ── Video — §48T: poster-first, preload="none" ── */}
      <div className="relative aspect-video bg-surface">
        <video
          ref={videoRef}
          controls
          preload="none"
          playsInline
          poster={cliVideo.poster}
          onTimeUpdate={handleTimeUpdate}
          className="size-full object-cover"
          aria-label={cliVideo.label}
        >
          <source src={cliVideo.src} type={cliVideo.type} />
          Your browser does not support the video tag.        </video>
      </div>

      {/* ── Chapter indicator bar — minimal ────────── */}
      <div className="flex items-center justify-between border-t border-border/30 bg-surface/40 px-4 py-2">
        <span className="text-[11px] tabular-nums text-muted/60">
          <span className="font-medium text-foreground/60">{activeIndex}</span>
          <span className="mx-0.5 text-border/60">/</span>
          <span>{cliChapters.length}</span>
        </span>
        <span className="text-[11px] font-medium text-foreground/60">
          {activeChapter.label}
        </span>
      </div>
    </div>
  );
}
