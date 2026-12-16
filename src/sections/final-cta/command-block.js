"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, animate as animateMotionValue, motion, useAnimate, useInView, useMotionValue, useReducedMotion } from "motion/react";
import { AlertCircle, Copy, RotateCcw } from "lucide-react";
import { installCommand } from "./final-cta.data";

const springEase = [0.22, 1, 0.36, 1];

function getCommandTokens(command) {
  return command.match(/\s+|[^\s]+/g) || [command];
}

export function CommandBlock() {
  const prefersReduced = Boolean(useReducedMotion());
  const commandLineVariants = {
    hidden: { opacity: 1 },
    visible: { opacity: 1 },
  };
  const commandCharacterVariants = {
    hidden: { opacity: 0, y: -8, filter: "blur(3px)" },
    visible: (delay) => ({
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: prefersReduced
        ? { duration: 0 }
        : {
            type: "spring",
            stiffness: 460,
            damping: 29,
            mass: 0.34,
            delay,
          },
    }),
  };
  const commandCursorVariants = {
    hidden: { opacity: 0, x: 0 },
    visible: (length) => ({
      opacity: 1,
      x: `${length}ch`,
      transition: prefersReduced
        ? { duration: 0 }
        : { duration: 1.02, delay: 0.62, ease: springEase },
    }),
  };
  const [scope, animate] = useAnimate();
  const terminalBorderRef = useRef(null);
  const terminalIsInView = useInView(terminalBorderRef, { amount: 0.2 });
  const glareOffset = useMotionValue(0);
  const glareOpacity = useMotionValue(0.06);
  const glowOpacity = useMotionValue(0.025);

  useEffect(() => {
    if (prefersReduced || !terminalIsInView) return undefined;

    const transition = {
      duration: 8.6,
      ease: [0.42, 0, 0.22, 1],
      repeat: Infinity,
      repeatType: "loop",
      repeatDelay: 1.2,
    };

    const offsetAnimation = animateMotionValue(
      glareOffset,
      glareOffset.get() - 1,
      transition,
    );
    const highlightAnimation = animateMotionValue(
      glareOpacity,
      [0.04, 0.82, 0.62, 0.04],
      transition,
    );
    const glowAnimation = animateMotionValue(
      glowOpacity,
      [0.015, 0.3, 0.2, 0.015],
      transition,
    );

    return () => {
      offsetAnimation.stop();
      highlightAnimation.stop();
      glowAnimation.stop();
    };
  }, [glareOffset, glareOpacity, glowOpacity, prefersReduced, terminalIsInView]);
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

  async function resetCopyArtwork(duration = 0.16) {
    await Promise.all([
      animate(".cta-clipboard", { opacity: 0, scale: 0.82 }, { duration }),
      animate(".cta-clipboard-outline", { pathLength: 0, opacity: 0 }, { duration }),
      animate(".cta-clipboard-cap", { pathLength: 0, opacity: 0 }, { duration }),
      animate(".cta-clipboard-check", { pathLength: 0, opacity: 0 }, { duration }),
      animate(".cta-copy-payload", { opacity: 0, x: 0, y: 0, scale: 1 }, { duration }),
      animate(".cta-copy-selection", { opacity: 0, scaleX: 0 }, { duration }),
      animate(".cta-copy-trace", { pathLength: 0, opacity: 0 }, { duration }),
    ]);
  }

  function scheduleCopyReset() {
    if (resetTimerRef.current) {
      window.clearTimeout(resetTimerRef.current);
    }

    resetTimerRef.current = window.setTimeout(async () => {
      await resetCopyArtwork(prefersReduced ? 0 : 0.2);
      setCopyState("idle");
      resetTimerRef.current = null;
    }, 1750);
  }

  async function drawClipboardConfirmation() {
    await Promise.all([
      animate(
        ".cta-clipboard",
        { opacity: [0, 1], scale: [0.78, 1.08, 1] },
        { duration: prefersReduced ? 0 : 0.34, ease: springEase },
      ),
      animate(
        ".cta-clipboard-outline",
        { pathLength: [0, 1], opacity: [0, 1] },
        { duration: prefersReduced ? 0 : 0.42, ease: springEase },
      ),
      animate(
        ".cta-clipboard-cap",
        { pathLength: [0, 1], opacity: [0, 1] },
        { duration: prefersReduced ? 0 : 0.26, delay: prefersReduced ? 0 : 0.12, ease: springEase },
      ),
    ]);

    await animate(
      ".cta-clipboard-check",
      { pathLength: [0, 1], opacity: [0, 1] },
      { duration: prefersReduced ? 0 : 0.28, ease: springEase },
    );
  }

  async function handleCopy() {
    if (copyBusyRef.current) return;

    if (resetTimerRef.current) {
      window.clearTimeout(resetTimerRef.current);
      resetTimerRef.current = null;
    }

    copyBusyRef.current = true;
    void resetCopyArtwork(0);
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
      setCopyState("settling");
      await drawClipboardConfirmation();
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

    setCopyState("transferring");

    try {
      await Promise.all([
        animate(
          "[data-copy-target]",
          {
            scale: [1, 0.91, 1],
            borderColor: ["#49453B", "#EBC45D", "#625C4E"],
            boxShadow: [
              "0 4px 14px rgba(0,0,0,0.22)",
              "0 0 0 3px rgba(235,196,93,0.12)",
              "0 4px 14px rgba(0,0,0,0.22)",
            ],
          },
          { duration: 0.34, ease: springEase },
        ),
        animate(
          ".cta-copy-selection",
          { opacity: [0, 0.82, 0], scaleX: [0, 1, 1] },
          { duration: 0.58, ease: springEase },
        ),
      ]);

      await Promise.all([
        animate(
          ".cta-copy-payload",
          {
            opacity: [0, 1, 1, 0],
            x: [0, targetX * 0.32, targetX * 0.78, targetX],
            y: [0, targetY - 16, targetY - 8, targetY],
            scale: [1, 0.94, 0.56, 0.18],
          },
          { duration: 0.86, ease: springEase },
        ),
        animate(
          ".cta-copy-trace",
          { pathLength: [0, 1], opacity: [0, 0.48, 0] },
          { duration: 0.86, ease: springEase },
        ),
      ]);

      setCopyState("settling");
      await drawClipboardConfirmation();
      await animate(
        "[data-copy-target]",
        { scale: [1, 1.08, 1] },
        { duration: 0.24, ease: springEase },
      );
    } catch {
      // Clipboard success is authoritative; interrupted decorative motion
      // must not turn a successful copy into a reported failure.
    }

    setCopyState("copied");
    scheduleCopyReset();
    copyBusyRef.current = false;
  }

  const commandCharacters = Array.from(installCommand);
  const commandTokens = getCommandTokens(installCommand);
  const revealComplete = prefersReduced || hasRevealed;
  const busy = ["copying", "transferring", "settling"].includes(copyState);
  const clipboardVisible = copyState === "settling" || copyState === "copied";
  const statusMessage =
    copyState === "copied"
      ? "Command copied. Paste it into your terminal."
      : copyState === "failed"
        ? "Clipboard unavailable. Select the command above to copy it manually."
        : busy
          ? "Copying the install command…"
          : "Run this in your project directory. Nothing executes in this page.";
  let characterOffset = 0;

  return (
    <motion.div
      ref={scope}
      onViewportEnter={() => setHasRevealed(true)}
      viewport={{ once: true, amount: 0.38 }}
      initial={prefersReduced ? false : { opacity: 0, y: 14 }}
      whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
      transition={{ duration: 0.62, ease: springEase }}
      className="relative w-full min-w-0"
    >
      <div
        ref={terminalBorderRef}
        className="relative overflow-hidden rounded-[5px] border border-[#625C4E]/80 bg-[#10100E]/95 shadow-[0_30px_90px_-44px_rgba(0,0,0,0.92),inset_0_1px_0_rgba(255,255,255,0.055)]"
      >
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, scaleX: 0 }}
          animate={revealComplete ? { opacity: 1, scaleX: 1 } : { opacity: 0, scaleX: 0 }}
          transition={{ duration: prefersReduced ? 0 : 0.86, delay: prefersReduced ? 0 : 0.12, ease: springEase }}
          className="absolute inset-x-0 top-0 z-20 h-px origin-left bg-[linear-gradient(90deg,transparent,rgba(235,196,93,0.75),rgba(195,154,67,0.18),transparent)]"
        />

        {!prefersReduced ? (
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 620"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 z-20 size-full overflow-visible"
          >
            <motion.rect
              x="3"
              y="3"
              width="994"
              height="614"
              rx="10"
              fill="none"
              stroke="#EBC45D"
              strokeWidth="7"
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray="0.15 0.85"
              style={{
                strokeDashoffset: glareOffset,
                opacity: glowOpacity,
                filter: "blur(5px)",
              }}
            />
            <motion.rect
              x="3"
              y="3"
              width="994"
              height="614"
              rx="10"
              fill="none"
              stroke="#F1D98F"
              strokeWidth="2"
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray="0.11 0.89"
              style={{
                strokeDashoffset: glareOffset,
                opacity: glareOpacity,
              }}
            />
          </svg>
        ) : null}

        <div className="flex items-center justify-between gap-3 border-b border-[#39372D] bg-[#191811] px-4 py-3 sm:px-5">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              {[0, 1, 2].map((dot) => (
                <motion.span
                  key={dot}
                  initial={prefersReduced ? false : { opacity: 0, scale: 0.5, y: -3 }}
                  animate={revealComplete ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.5, y: -3 }}
                  transition={{ duration: prefersReduced ? 0 : 0.24, delay: prefersReduced ? 0 : 0.12 + dot * 0.065, ease: springEase }}
                  className={`size-2 rounded-full ${dot === 0 ? "bg-[#625C4E]" : dot === 1 ? "bg-[#8F8060]" : "bg-[#A17A27]"}`}
                />
              ))}
            </div>
            <motion.span
              initial={prefersReduced ? false : { opacity: 0, x: -5 }}
              animate={revealComplete ? { opacity: 1, x: 0 } : { opacity: 0, x: -5 }}
              transition={{ duration: prefersReduced ? 0 : 0.35, delay: prefersReduced ? 0 : 0.22, ease: springEase }}
              className="truncate font-mono text-[10px] uppercase tracking-[0.15em] text-[#9F998B]"
            >
              install · local shell
            </motion.span>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <span className="rounded-[2px] border border-[#625C4E]/70 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-[#C9B991]">
              bash
            </span>
            <motion.button
              type="button"
              onClick={() => setRevealKey((current) => current + 1)}
              disabled={busy}
              whileHover={prefersReduced ? undefined : { color: "#EBC45D", rotate: -12 }}
              whileTap={prefersReduced ? undefined : { scale: 0.9 }}
              aria-label="Replay command reveal"
              title="Replay command reveal"
              className="inline-flex size-7 items-center justify-center rounded-[3px] text-[#8F897C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EBC45D] disabled:cursor-not-allowed"
            >
              <RotateCcw size={13} aria-hidden="true" />
            </motion.button>
          </div>
        </div>

        <div className="relative flex min-w-0 items-center gap-3 overflow-hidden px-3 py-5 sm:px-5 sm:py-6">
          <motion.span
            aria-hidden="true"
            initial={{ opacity: 0, scaleX: 0 }}
            className="cta-copy-selection pointer-events-none absolute inset-y-0 left-0 z-10 w-full origin-left bg-[linear-gradient(90deg,rgba(195,154,67,0.02),rgba(235,196,93,0.17),rgba(195,154,67,0.02))]"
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

          <motion.span
            initial={prefersReduced ? false : { opacity: 0, x: -5 }}
            animate={revealComplete ? { opacity: 1, x: 0 } : { opacity: 0, x: -5 }}
            transition={{ duration: prefersReduced ? 0 : 0.34, delay: prefersReduced ? 0 : 0.18, ease: springEase }}
            className="relative z-0 shrink-0 font-mono text-[13px] text-[#EBC45D] sm:text-[14px]"
            aria-hidden="true"
          >
            $
          </motion.span>

          <div className="relative z-0 min-w-0 flex-1 overflow-x-auto [scrollbar-color:#514C3D_#191811] [scrollbar-width:thin]">
            <code className="block min-w-max select-all whitespace-nowrap font-mono text-[11px] font-medium tracking-[-0.025em] text-[#F2F0E9] sm:text-[13px]">
              <span className="sr-only select-none">{installCommand}</span>
              <motion.span
                key={revealKey}
                aria-hidden="true"
                initial={prefersReduced ? "visible" : "hidden"}
                whileInView={prefersReduced ? undefined : "visible"}
                animate={prefersReduced ? "visible" : undefined}
                viewport={{ once: true, amount: 0.52 }}
                variants={commandLineVariants}
                className="relative inline-block whitespace-pre"
              >
                {commandTokens.map((token, tokenIndex) => {
                  if (/^\s+$/.test(token)) {
                    characterOffset += token.length;

                    return (
                      <span key={`space-${tokenIndex}`} className="inline-block whitespace-pre">
                        {token}
                      </span>
                    );
                  }

                  const tokenOffset = characterOffset;
                  characterOffset += token.length;

                  return (
                    <span key={`token-${tokenIndex}`} className="inline-block">
                      {Array.from(token).map((character, characterIndex) => (
                        <motion.span
                          key={characterIndex}
                          variants={commandCharacterVariants}
                          custom={0.62 + (tokenOffset + characterIndex) * 0.032}
                          className="inline-block"
                        >
                          {character}
                        </motion.span>
                      ))}
                    </span>
                  );
                })}

                <motion.span
                  variants={commandCursorVariants}
                  custom={commandCharacters.length}
                  className="absolute left-0 top-[2px] h-[1.05em] w-px bg-[#EBC45D]"
                />
              </motion.span>
            </code>
          </div>

          <motion.span
            aria-hidden="true"
            initial={{ opacity: 0, x: 0, y: 0, scale: 1 }}
            data-copy-payload
            className="cta-copy-payload pointer-events-none absolute left-[12%] top-[27px] z-20 max-w-[72%] overflow-hidden whitespace-nowrap rounded-[2px] border border-[#EBC45D]/35 bg-[#2B2517]/95 px-2 py-1 font-mono text-[10px] text-[#F2D98E] shadow-[0_8px_25px_rgba(0,0,0,0.4)] sm:left-[13%] sm:text-[11px]"
          >
            {installCommand}
          </motion.span>

          <motion.button
            type="button"
            onClick={handleCopy}
            disabled={busy}
            whileHover={!prefersReduced && !busy ? { scale: 1.045, color: "#EBC45D" } : undefined}
            aria-label={
              copyState === "copied"
                ? "Command copied"
                : copyState === "failed"
                  ? "Retry copying the install command"
                  : "Copy install command"
            }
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
              initial={{ opacity: 0, scale: 0.82 }}
              className="cta-clipboard pointer-events-none absolute inset-0 m-auto size-[15px]"
            >
              <motion.path
                className="cta-clipboard-outline"
                d="M8 5H6.8A1.8 1.8 0 0 0 5 6.8v11.4A1.8 1.8 0 0 0 6.8 20h10.4a1.8 1.8 0 0 0 1.8-1.8V6.8A1.8 1.8 0 0 0 17.2 5H16"
                stroke="#EBC45D"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
              />
              <motion.path
                className="cta-clipboard-cap"
                d="M9 4.5h6a1.5 1.5 0 0 1 1.5 1.5v1H7.5V6A1.5 1.5 0 0 1 9 4.5Z"
                stroke="#EBC45D"
                strokeWidth="1.5"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
              />
              <motion.path
                className="cta-clipboard-check"
                d="m8.5 13 2.3 2.3 4.8-5"
                stroke="#EBC45D"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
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

      <div
        aria-live="polite"
        aria-atomic="true"
        className="mt-3 min-h-6"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={statusMessage}
            initial={prefersReduced ? false : { opacity: 0, y: 5, filter: "blur(2px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -4, filter: "blur(2px)" }}
            transition={{ duration: prefersReduced ? 0 : 0.22, ease: springEase }}
            className="max-w-[390px] text-[10px] leading-5 text-[#9F998B]"
          >
            {statusMessage}
          </motion.p>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
