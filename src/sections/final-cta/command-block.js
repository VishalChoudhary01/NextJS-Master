"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useAnimate, useReducedMotion } from "motion/react";
import { AlertCircle, Copy, RotateCcw } from "lucide-react";
import { installCommand } from "./final-cta.data";

const springEase = [0.22, 1, 0.36, 1];

export function CommandBlock() {
  const prefersReduced = Boolean(useReducedMotion());
  const [scope, animate] = useAnimate();
  const [hasRevealed, setHasRevealed] = useState(false);
  const [revealKey, setRevealKey] = useState(0);
  const [copyState, setCopyState] = useState("idle");
  const copyBusyRef = useRef(false);
  const resetTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  function scheduleCopyReset() {
    if (resetTimerRef.current) {
      window.clearTimeout(resetTimerRef.current);
    }

    resetTimerRef.current = window.setTimeout(() => {
      setCopyState("idle");
      animate(".cta-copy-payload", { opacity: 0, x: 0, y: 0, scale: 1 }, { duration: 0.16 });
      animate(".cta-copy-selection", { opacity: 0, scaleX: 0 }, { duration: 0.16 });
      animate(".cta-copy-trace", { pathLength: 0, opacity: 0 }, { duration: 0.16 });
      resetTimerRef.current = null;
    }, 1650);
  }

  async function handleCopy() {
    if (copyBusyRef.current) return;

    if (resetTimerRef.current) {
      window.clearTimeout(resetTimerRef.current);
      resetTimerRef.current = null;
    }

    copyBusyRef.current = true;
    setCopyState("copying");

    try {
      if (typeof navigator === "undefined" || !navigator.clipboard?.writeText) {
        throw new Error("Clipboard API unavailable");
      }

      await navigator.clipboard.writeText(installCommand);
    } catch {
      setCopyState("failed");
      copyBusyRef.current = false;
      return;
    }

    if (prefersReduced) {
      setCopyState("copied");
      scheduleCopyReset();
      copyBusyRef.current = false;
      return;
    }

    const payloadElement = scope.current?.querySelector("[data-copy-payload]");
    const copyTargetElement = scope.current?.querySelector("[data-copy-target]");
    const payloadRect = payloadElement?.getBoundingClientRect();
    const targetRect = copyTargetElement?.getBoundingClientRect();
    const targetX = payloadRect && targetRect
      ? targetRect.left + targetRect.width / 2 - (payloadRect.left + payloadRect.width / 2)
      : 220;
    const targetY = payloadRect && targetRect
      ? targetRect.top + targetRect.height / 2 - (payloadRect.top + payloadRect.height / 2)
      : 0;

    setCopyState("animating");

    try {
      await animate(
        ".cta-copy-selection",
        { opacity: [0, 0.88, 0], scaleX: [0, 1, 1] },
        { duration: 0.72, ease: springEase },
      );

      await Promise.all([
        animate(
          ".cta-copy-payload",
          {
            opacity: [0, 1, 1, 0],
            x: [0, targetX * 0.34, targetX * 0.76, targetX],
            y: [0, targetY - 12, targetY - 7, targetY],
            scale: [1, 0.9, 0.62, 0.24],
          },
          { duration: 0.94, ease: springEase },
        ),
        animate(
          ".cta-copy-trace",
          { pathLength: [0, 1], opacity: [0, 0.42, 0] },
          { duration: 0.94, ease: springEase },
        ),
      ]);
    } catch {
      // Clipboard success is authoritative; an animation interruption must not
      // turn a successful copy into a reported failure.
    }

    setCopyState("copied");
    scheduleCopyReset();
    copyBusyRef.current = false;
  }

  const commandCharacters = Array.from(installCommand);
  const revealComplete = prefersReduced || hasRevealed;
  const busy = copyState === "copying" || copyState === "animating";
  const clipboardVisible = copyState === "animating" || copyState === "copied";

  return (
    <motion.div
      ref={scope}
      onViewportEnter={() => setHasRevealed(true)}
      viewport={{ once: true, amount: 0.38 }}
      initial={prefersReduced ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.62, ease: springEase }}
      className="relative w-full min-w-0"
    >
      <div className="relative overflow-hidden rounded-[5px] border border-[#625C4E]/80 bg-[#10100E]/95 shadow-[0_30px_90px_-44px_rgba(0,0,0,0.92),inset_0_1px_0_rgba(255,255,255,0.055)]">
        <div className="flex items-center justify-between gap-3 border-b border-[#39372D] bg-[#191811] px-4 py-3 sm:px-5">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="size-2 rounded-full bg-[#625C4E]" />
              <span className="size-2 rounded-full bg-[#8F8060]" />
              <span className="size-2 rounded-full bg-[#A17A27]" />
            </div>
            <span className="truncate font-mono text-[10px] uppercase tracking-[0.15em] text-[#9F998B]">
              install · local shell
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <span className="rounded-[2px] border border-[#625C4E]/70 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-[#C9B991]">
              bash
            </span>
            <motion.button
              type="button"
              onClick={() => setRevealKey((current) => current + 1)}
              whileHover={prefersReduced ? undefined : { color: "#EBC45D", rotate: -18 }}
              whileTap={prefersReduced ? undefined : { scale: 0.9 }}
              aria-label="Replay command reveal"
              title="Replay command reveal"
              className="inline-flex size-7 items-center justify-center rounded-[3px] text-[#8F897C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EBC45D]"
            >
              <RotateCcw size={13} aria-hidden="true" />
            </motion.button>
          </div>
        </div>

        <div className="relative flex min-w-0 items-center gap-3 overflow-hidden px-3 py-5 sm:px-5 sm:py-6">
          <motion.span
            aria-hidden="true"
            initial={{ opacity: 0, scaleX: 0 }}
            className="cta-copy-selection pointer-events-none absolute inset-y-0 left-0 z-10 w-full origin-left bg-[linear-gradient(90deg,rgba(195,154,67,0.02),rgba(235,196,93,0.16),rgba(195,154,67,0.02))]"
          />
          <svg
            viewBox="0 0 1000 80"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[15] h-full w-full overflow-visible"
          >
            <motion.path
              className="cta-copy-trace"
              d="M 120 48 C 350 -8 675 -8 930 48"
              fill="none"
              stroke="#EBC45D"
              strokeOpacity="0.5"
              strokeWidth="1.1"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
            />
          </svg>

          <span className="relative z-0 shrink-0 font-mono text-[13px] text-[#EBC45D] sm:text-[14px]" aria-hidden="true">
            $
          </span>

          <div className="relative z-0 min-w-0 flex-1 overflow-x-auto [scrollbar-color:#514C3D_#191811] [scrollbar-width:thin]">
            <code
              aria-label={installCommand}
              className="block min-w-max select-all whitespace-nowrap font-mono text-[11px] font-medium tracking-[-0.025em] text-[#F2F0E9] sm:text-[13px]"
            >
              <span className="sr-only">{installCommand}</span>
              <span key={revealKey} aria-hidden="true" className="relative inline-block whitespace-pre">
                {commandCharacters.map((character, index) => (
                  <motion.span
                    key={index}
                    initial={prefersReduced ? false : { opacity: 0, y: -8, filter: "blur(3px)" }}
                    animate={revealComplete
                      ? { opacity: 1, y: 0, filter: "blur(0px)" }
                      : { opacity: 0, y: -8, filter: "blur(3px)" }}
                    transition={prefersReduced
                      ? { duration: 0 }
                      : {
                          type: "spring",
                          stiffness: 440,
                          damping: 30,
                          mass: 0.38,
                          delay: index * 0.026,
                        }}
                    className="inline-block"
                  >
                    {character}
                  </motion.span>
                ))}
                <motion.span
                  initial={prefersReduced ? false : { opacity: 0, x: 0 }}
                  animate={revealComplete
                    ? { opacity: 1, x: `${commandCharacters.length}ch` }
                    : { opacity: 0, x: 0 }}
                  transition={prefersReduced
                    ? { duration: 0 }
                    : { duration: 0.98, delay: 0.02, ease: springEase }}
                  className="absolute left-0 top-[2px] h-[1.05em] w-px bg-[#EBC45D]"
                />
              </span>
            </code>
          </div>

          <motion.span
            aria-hidden="true"
            initial={{ opacity: 0, x: 0, y: 0, scale: 1 }}
            data-copy-payload
            className="cta-copy-payload pointer-events-none absolute left-[12%] top-[27px] z-20 max-w-[72%] overflow-hidden rounded-[2px] border border-[#EBC45D]/35 bg-[#2B2517]/95 px-2 py-1 font-mono text-[10px] text-[#F2D98E] shadow-[0_8px_25px_rgba(0,0,0,0.4)] sm:left-[13%] sm:text-[11px]"
          >
            {installCommand}
          </motion.span>

          <motion.button
            type="button"
            onClick={handleCopy}
            disabled={busy}
            whileHover={!prefersReduced && !busy ? { scale: 1.06, color: "#EBC45D" } : undefined}
            whileTap={!prefersReduced && !busy ? { scale: 0.9 } : undefined}
            aria-label={copyState === "copied" ? "Command copied" : "Copy install command"}
            data-copy-target
            className="relative z-30 inline-flex size-9 shrink-0 items-center justify-center rounded-[3px] border border-[#49453B] bg-[#1C1B17] text-[#B6B1A4] shadow-[0_4px_14px_rgba(0,0,0,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EBC45D] disabled:cursor-wait"
          >
            <Copy
              size={14}
              aria-hidden="true"
              className={!clipboardVisible && copyState !== "failed" ? "block" : "hidden"}
            />
            {copyState === "failed" ? (
              <AlertCircle size={14} className="text-[#E18A78]" aria-hidden="true" />
            ) : null}
            <motion.svg
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              initial={false}
              animate={{ opacity: clipboardVisible ? 1 : 0, scale: clipboardVisible ? 1 : 0.82 }}
              transition={{ duration: prefersReduced ? 0 : 0.18, ease: springEase }}
              className="pointer-events-none absolute inset-0 m-auto size-[15px]"
            >
              <motion.path
                className="cta-clipboard-outline"
                d="M8 5H6.8A1.8 1.8 0 0 0 5 6.8v11.4A1.8 1.8 0 0 0 6.8 20h10.4a1.8 1.8 0 0 0 1.8-1.8V6.8A1.8 1.8 0 0 0 17.2 5H16"
                stroke="#EBC45D"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: clipboardVisible ? 1 : 0, opacity: clipboardVisible ? 1 : 0 }}
                transition={{
                  duration: prefersReduced ? 0 : clipboardVisible ? 0.64 : 0.18,
                  delay: !prefersReduced && clipboardVisible ? 0.27 : 0,
                  ease: springEase,
                }}
              />
              <motion.path
                d="M9 4.5h6a1.5 1.5 0 0 1 1.5 1.5v1H7.5V6A1.5 1.5 0 0 1 9 4.5Z"
                stroke="#EBC45D"
                strokeWidth="1.5"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: clipboardVisible ? 1 : 0, opacity: clipboardVisible ? 1 : 0 }}
                transition={{ duration: prefersReduced ? 0 : clipboardVisible ? 0.24 : 0.14, delay: prefersReduced ? 0 : clipboardVisible ? 0.08 : 0 }}
              />
              <motion.path
                className="cta-clipboard-check"
                d="m8.5 13 2.3 2.3 4.8-5"
                stroke="#EBC45D"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{
                  pathLength: copyState === "copied" ? 1 : 0,
                  opacity: copyState === "copied" ? 1 : 0,
                }}
                transition={{
                  duration: prefersReduced ? 0 : copyState === "copied" ? 0.3 : 0.14,
                  ease: springEase,
                }}
              />
            </motion.svg>
          </motion.button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#302E25] bg-[#15140F] px-4 py-2.5 sm:px-5">
          <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#7F796C]">
            {copyState === "copied" ? "clipboard · ready" : "command · ready to run"}
          </span>
          <span className="font-mono text-[9px] text-[#7F796C]">
            {commandCharacters.length} characters
          </span>
        </div>
      </div>

      <div className="mt-3 flex min-h-6 flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <p aria-live="polite" className="max-w-[390px] text-[10px] leading-5 text-[#9F998B]">
          {copyState === "copied"
            ? "Command copied. Paste it into your terminal."
            : copyState === "failed"
              ? "Clipboard unavailable. Select the command above to copy it manually."
              : copyState === "copying" || copyState === "animating"
                ? "Copying the install command…"
                : "Run this in your project directory. Nothing executes in this page."}
        </p>
      </div>
    </motion.div>
  );
}
