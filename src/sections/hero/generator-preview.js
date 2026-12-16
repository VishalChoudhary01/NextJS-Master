"use client";

import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { terminalSequence, terminalStaticLines } from "./terminal-commands";
import { useBrandIntro } from "@/components/shared/brand-intro-provider";

const easeOut = [0.22, 1, 0.36, 1];

const toneClasses = {
  prompt: "text-[#8DB9C8]",
  answer: "text-[#E3E6E8]",
  info: "text-[#9ABED0]",
  package: "text-[#B7C0C7]",
  step: "text-[#C3C8CE]",
  success: "text-[#A8C69E]",
  strong: "font-semibold text-[#F0F1F2]",
  muted: "text-[#858B93]",
};

const outputGroupVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.045,
    },
  },
};

const outputLineVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.18, ease: easeOut },
  },
};

const statusLabels = {
  standby: "standby",
  starting: "starting",
  typing: "typing",
  configuring: "configuring",
  generating: "generating",
  installing: "installing",
  validating: "validating",
  "starting-server": "starting",
  complete: "ready",
  replaying: "replay",
};

function TextValue({ text, active, typingClip, cursorX }) {
  return (
    <span className="relative inline-block min-w-0 whitespace-pre">
      {active ? (
        <>
          <motion.span
            className="inline-block whitespace-pre"
            style={{ clipPath: typingClip }}
          >
            {text}
          </motion.span>
          <motion.span
            aria-hidden="true"
            className="absolute left-0 top-[3px] h-[0.9em] w-[0.42em] bg-[#E2D9BF]"
            style={{ x: cursorX }}
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 0.96, ease: "linear", repeat: Infinity }}
          />
        </>
      ) : (
        text
      )}
    </span>
  );
}

function OutputGroup({ event, reduced }) {
  const lines = event.lines || [];
  const className =
    "whitespace-pre-wrap break-words font-mono text-[10px] leading-[1.75] sm:text-[11px] xl:text-[11.5px]";

  if (reduced) {
    return (
      <div className="space-y-0">
        {lines.map((line, index) => (
          <div
            className={className + " " + (toneClasses[line.tone] || toneClasses.muted)}
            key={event.id + "-" + index}
          >
            {line.text || " "}
          </div>
        ))}
      </div>
    );
  }

  return (
    <motion.div
      variants={outputGroupVariants}
      initial="hidden"
      animate="visible"
      className="space-y-0"
    >
      {lines.map((line, index) => (
        <motion.div
          key={event.id + "-" + index}
          variants={outputLineVariants}
          className={className + " " + (toneClasses[line.tone] || toneClasses.muted)}
        >
          {line.text || " "}
        </motion.div>
      ))}
    </motion.div>
  );
}

function ChoiceBlock({
  event,
  active = false,
  activeIndex,
  activeSelections = [],
}) {
  const isMulti = event.type === "multi-choice";
  const finalIndex = event.selectedIndex ?? 0;
  const selectedIndices = active ? activeSelections : event.selectedIndices || [];
  const cursorIndex = active ? activeIndex : finalIndex;
  const rowHeight = 20;

  return (
    <div className="font-mono text-[10px] leading-[1.55] sm:text-[11px] xl:text-[11.5px]">
      <div className="text-[#8DB9C8]">
        <span className="mr-2 text-[#C2A15A]">◇</span>
        {event.question}
      </div>

      <div className="relative mt-1 pl-1">
        {active ? (
          <motion.div
            aria-hidden="true"
            className="absolute left-0 right-0 top-0 h-5 border border-[#B9974B]/30 bg-[#B9974B]/[0.09]"
            animate={{ y: cursorIndex * rowHeight }}
            transition={{
              type: "spring",
              stiffness: 360,
              damping: 34,
              mass: 0.5,
            }}
          />
        ) : null}

        {event.options.map((option, index) => {
          const selected = isMulti
            ? selectedIndices.includes(index)
            : !active && index === finalIndex;
          const focused = index === cursorIndex;

          return (
            <div
              key={option}
              className={
                "relative z-[1] flex h-5 items-center gap-2 px-1 " +
                (active && focused
                  ? "text-[#F0E5C8]"
                  : selected
                    ? "text-[#C9B47E]"
                    : "text-[#A6ADB3]")
              }
            >
              <span className="inline-flex w-[24px] shrink-0 justify-start text-[#A8B0B8]">
                {isMulti ? (selected ? "[x]" : "[ ]") : focused ? "›" : "○"}
              </span>
              <span className="min-w-0 truncate">{option}</span>
            </div>
          );
        })}
      </div>

      <div className="mt-1 min-h-4 pl-1 text-[#858B93]">
        <span className="mr-2 text-[#A8B0B8]">↳</span>
        {active
          ? isMulti
            ? "Confirming selected sections…"
            : "Confirming selected answer…"
          : isMulti
            ? event.selectedIndices.length + " choices confirmed"
            : "Selected: " + event.options[finalIndex]}
      </div>
    </div>
  );
}

function TerminalEvent({
  event,
  reduced,
  activeText,
  activeChoice,
  activeChoiceIndex,
  activeSelections,
  typingClip,
  cursorX,
}) {
  if (event.type === "command") {
    const isTyping = activeText?.id === event.id;

    return (
      <div className="flex min-w-0 items-start gap-2 font-mono text-[10px] leading-[1.75] text-[#F0F1F2] sm:text-[11px] xl:text-[11.5px]">
        <span className="shrink-0 select-none text-[#A8B0B8]">$</span>
        <span className="min-w-0 whitespace-pre-wrap break-words">
          <TextValue
            text={event.command}
            active={isTyping}
            typingClip={typingClip}
            cursorX={cursorX}
          />
        </span>
      </div>
    );
  }

  if (event.type === "input") {
    const isTyping = activeText?.id === event.id;

    return (
      <div className="font-mono text-[10px] leading-[1.75] sm:text-[11px] xl:text-[11.5px]">
        <div className="text-[#8DB9C8]">
          <span className="mr-2 text-[#C2A15A]">◇</span>
          {event.question}
        </div>
        <div className="flex min-w-0 items-start gap-2 text-[#E3E6E8]">
          <span className="shrink-0 text-[#A8B0B8]">│</span>
          <span className="min-w-0 whitespace-pre-wrap break-words">
            <TextValue
              text={event.value}
              active={isTyping}
              typingClip={typingClip}
              cursorX={cursorX}
            />
          </span>
        </div>
      </div>
    );
  }

  if (event.type === "choice" || event.type === "multi-choice") {
    return (
      <ChoiceBlock
        event={event}
        active={activeChoice?.id === event.id}
        activeIndex={activeChoiceIndex}
        activeSelections={activeSelections}
      />
    );
  }

  return <OutputGroup event={event} reduced={reduced} />;
}

export function GeneratorPreview() {
  const prefersReducedMotion = useReducedMotion();
  const { introComplete } = useBrandIntro();
  const isReduced = Boolean(prefersReducedMotion);
  const [history, setHistory] = useState([]);
  const [showStaticTranscript, setShowStaticTranscript] = useState(false);
  const [activeText, setActiveText] = useState(null);
  const [activeChoice, setActiveChoice] = useState(null);
  const [activeChoiceIndex, setActiveChoiceIndex] = useState(0);
  const [activeSelections, setActiveSelections] = useState([]);
  const [phase, setPhase] = useState("standby");
  const [scrollRevision, setScrollRevision] = useState(0);

  const viewportRef = useRef(null);
  const terminalFrameRef = useRef(null);
  const terminalFrameInView = useInView(terminalFrameRef, { amount: 0.18 });
  const shouldFollowRef = useRef(true);
  const autoScrollRef = useRef(false);
  const hasPlayedRef = useRef(false);
  const typingControlsRef = useRef(null);

  const typingProgress = useMotionValue(0);
  const typingLength = useMotionValue(0);
  const typingClip = useTransform(
    typingProgress,
    (progress) => `inset(0 ${100 - progress * 100}% 0 0)`,
  );
  const cursorX = useTransform(
    [typingProgress, typingLength],
    ([progress, length]) => `${progress * length}ch`,
  );

  const scrollTarget = useMotionValue(0);
  const smoothScrollTop = useSpring(scrollTarget, {
    stiffness: 150,
    damping: 32,
    mass: 0.9,
    restDelta: 0.5,
  });

  const isInView = useInView(viewportRef, {
    once: true,
    amount: 0.14,
  });

  useEffect(() => {
    return smoothScrollTop.on("change", (top) => {
      const viewport = viewportRef.current;
      if (!viewport || !shouldFollowRef.current) return;
      viewport.scrollTop = top;
    });
  }, [smoothScrollTop]);

  useEffect(() => {
    if (!scrollRevision || isReduced || showStaticTranscript) return;

    const viewport = viewportRef.current;
    if (!viewport || !shouldFollowRef.current) return;

    autoScrollRef.current = true;
    scrollTarget.set(viewport.scrollHeight);
  }, [scrollRevision, isReduced, scrollTarget, showStaticTranscript]);

  useEffect(() => {
    if (isReduced) {
      shouldFollowRef.current = false;
      const timer = window.setTimeout(() => setShowStaticTranscript(true), 0);
      return () => window.clearTimeout(timer);
    }

    // The viewport can intersect while the intro curtain still covers it.
    // Start the terminal only after the hero preview has actually been revealed.
    if (!introComplete || !isInView || hasPlayedRef.current) return undefined;

    hasPlayedRef.current = true;
    let stopped = false;
    const timers = new Map();

    const wait = (duration) =>
      new Promise((resolve) => {
        const timer = window.setTimeout(() => {
          timers.delete(timer);
          resolve();
        }, duration);
        timers.set(timer, resolve);
      });

    const publishCheckpoint = () => {
      setScrollRevision((revision) => revision + 1);
    };

    async function playSession() {
      let cycle = 0;
      shouldFollowRef.current = true;
      setShowStaticTranscript(false);

      while (!stopped) {
        cycle += 1;
        setHistory([]);
        setActiveText(null);
        setActiveChoice(null);
        setActiveSelections([]);
        setPhase("starting");
        scrollTarget.jump(0);
        smoothScrollTop.jump(0);
        if (viewportRef.current) viewportRef.current.scrollTop = 0;

        await wait(1000);
        if (stopped) return;

        for (const event of terminalSequence) {
          if (stopped) return;
          setPhase(event.phase);

          if (event.type === "command" || event.type === "input") {
            const value = event.type === "command" ? event.command : event.value;
            const prefix = event.type === "command" ? "$" : "│";

            typingProgress.set(0);
            typingLength.set(value.length);
            setHistory((previous) => [...previous, event]);
            setActiveText({
              id: event.id,
              prefix,
              text: value,
            });
            publishCheckpoint();

            await wait(90);
            if (stopped) return;

            const controls = animate(typingProgress, 1, {
              duration: event.duration,
              ease: "linear",
            });
            typingControlsRef.current = controls;
            await controls.finished.catch(() => {});
            typingControlsRef.current = null;
            if (stopped) return;

            setActiveText(null);
            await wait(event.hold ?? 180);
            if (stopped) return;
            continue;
          }

          if (event.type === "choice" || event.type === "multi-choice") {
            const startingIndex = event.startIndex ?? 0;
            setHistory((previous) => [...previous, event]);
            setActiveChoice(event);
            setActiveChoiceIndex(startingIndex);
            setActiveSelections([]);
            publishCheckpoint();
            await wait(event.promptDelay ?? 220);
            if (stopped) return;

            if (event.type === "multi-choice") {
              for (let index = 0; index < event.options.length; index += 1) {
                setActiveChoiceIndex(index);

                if (event.selectedIndices.includes(index)) {
                  setActiveSelections((previous) => [...previous, index]);
                }

                await wait(event.scanDuration ?? 100);
                if (stopped) return;
              }
            } else {
              const direction = event.selectedIndex >= startingIndex ? 1 : -1;
              let currentIndex = startingIndex;

              while (currentIndex !== event.selectedIndex) {
                await wait(event.stepDuration ?? 180);
                if (stopped) return;
                currentIndex += direction;
                setActiveChoiceIndex(currentIndex);
              }
            }

            await wait(event.confirmDelay ?? 260);
            if (stopped) return;

            setActiveChoice(null);
            setActiveSelections([]);
            await wait(event.hold ?? 180);
            if (stopped) return;
            continue;
          }

          setHistory((previous) => [...previous, event]);
          publishCheckpoint();
          await wait(event.hold ?? 320);
          if (stopped) return;
        }

        setPhase("complete");
        await wait(1100);
        if (stopped) return;

        setHistory([
          {
            id: "replay-" + cycle,
            type: "output",
            lines: [{ text: "↻  Replaying the CLI session...", tone: "muted" }],
          },
        ]);
        setPhase("replaying");
        publishCheckpoint();
        await wait(700);
        if (stopped) return;
      }
    }

    playSession();

    return () => {
      stopped = true;
      hasPlayedRef.current = false;
      timers.forEach((resolve, timer) => {
        window.clearTimeout(timer);
        resolve();
      });
      timers.clear();
      typingControlsRef.current?.stop();
      typingControlsRef.current = null;
    };
  }, [
    introComplete,
    isInView,
    isReduced,
    scrollTarget,
    smoothScrollTop,
    typingLength,
    typingProgress,
  ]);

  function markManualScrollIntent() {
    const viewport = viewportRef.current;
    shouldFollowRef.current = false;
    autoScrollRef.current = false;

    if (!viewport) return;
    scrollTarget.jump(viewport.scrollTop);
    smoothScrollTop.jump(viewport.scrollTop);
  }

  function handleViewportScroll() {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const distanceFromBottom =
      viewport.scrollHeight - viewport.scrollTop - viewport.clientHeight;

    if (autoScrollRef.current) {
      if (distanceFromBottom < 24) autoScrollRef.current = false;
      return;
    }

    shouldFollowRef.current = distanceFromBottom < 36;

    if (shouldFollowRef.current) {
      scrollTarget.set(viewport.scrollHeight);
      autoScrollRef.current = true;
    }
  }

  const isStatic = isReduced || showStaticTranscript;
  const statusLabel = isStatic ? "static" : statusLabels[phase] || "running";
  const visibleHistory = isStatic ? terminalStaticLines : history;

  return (
    <div className="relative w-full min-w-0">
      <div
        ref={terminalFrameRef}
        className="relative isolate overflow-hidden rounded-[6px] bg-[#625C4E]/85 p-px shadow-[0_34px_88px_-48px_rgba(0,0,0,0.96),0_1px_0_rgba(255,255,255,0.04)_inset,0_0_0_1px_rgba(255,255,255,0.012)]"
      >
        {!isReduced ? (
          <motion.div
            aria-hidden="true"
            initial={{ left: "50%", top: "0%" }}
            animate={
              terminalFrameInView
                ? {
                    left: ["50%", "100%", "100%", "100%", "50%", "0%", "0%", "0%", "50%"],
                    top: ["0%", "0%", "50%", "100%", "100%", "100%", "50%", "0%", "0%"],
                  }
                : { left: "50%", top: "0%" }
            }
            transition={
              terminalFrameInView
                ? {
                    duration: 12,
                    ease: [0.37, 0, 0.63, 1],
                    repeat: Infinity,
                  }
                : { duration: 0.2, ease: easeOut }
            }
            className="pointer-events-none absolute left-1/2 top-0 z-0 size-[220px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(235,196,93,0.98)_0%,rgba(195,154,67,0.55)_27%,rgba(195,154,67,0.14)_54%,transparent_72%)] opacity-90"
          />
        ) : null}

        <div
          id="hero-terminal"
          role="region"
          aria-label="Animated example session of the NextJS Master Setup command-line interface"
          className="relative z-10 overflow-hidden rounded-[5px] bg-[#10100E] text-[#E6E4DD] shadow-[0_1px_0_rgba(255,255,255,0.04)_inset,0_0_0_1px_rgba(255,255,255,0.012)]"
        >
          <div className="flex items-center justify-between gap-3 border-b border-[#302E25] bg-[#191811] px-4 py-3.5 sm:px-5">
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex shrink-0 items-center gap-[5px]" aria-hidden="true">
                <i className="size-[7px] rounded-full bg-[#A35E56]" />
                <i className="size-[7px] rounded-full bg-[#A68B50]" />
                <i className="size-[7px] rounded-full bg-[#638E72]" />
              </span>
              <span className="truncate font-mono text-[10px] font-medium text-[#D5D8DC] sm:text-[11px]">
                ~/projects
              </span>
            </div>
  
            <div className="flex shrink-0 items-center gap-2 font-mono text-[8px] uppercase tracking-[0.12em] text-[#81878E] sm:text-[9px]">
              <motion.span
                aria-hidden="true"
                className="size-[6px] rounded-full bg-[#A8C69E]"
                animate={
                  isStatic || phase === "complete" || phase === "standby"
                    ? { opacity: 1 }
                    : { opacity: [0.5, 1, 0.5] }
                }
                transition={{
                  duration: 1.35,
                  ease: "easeInOut",
                  repeat: isStatic || phase === "complete" || phase === "standby" ? 0 : Infinity,
                }}
              />
              <span>{statusLabel}</span>
            </div>
          </div>
  
          <div
            ref={viewportRef}
            tabIndex={0}
            onScroll={handleViewportScroll}
            onWheel={markManualScrollIntent}
            onTouchStart={markManualScrollIntent}
            onPointerDown={markManualScrollIntent}
            onKeyDown={(event) => {
              if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(event.key)) {
                markManualScrollIntent();
              }
            }}
            aria-label="Scrollable terminal transcript"
            className="h-[390px] overscroll-contain overflow-y-auto px-4 py-4.5 sm:h-[430px] sm:px-5 sm:py-5 xl:h-[470px] [scrollbar-color:color-mix(in_srgb,var(--brand-primary)_55%,#514C3D)_#191811] [scrollbar-width:thin] [&::-webkit-scrollbar]:w-[9px] [&::-webkit-scrollbar-track]:bg-[#191811] [&::-webkit-scrollbar-thumb]:min-h-[36px] [&::-webkit-scrollbar-thumb]:rounded-[4px] [&::-webkit-scrollbar-thumb]:border-2 [&::-webkit-scrollbar-thumb]:border-solid [&::-webkit-scrollbar-thumb]:border-[#191811] [&::-webkit-scrollbar-thumb]:bg-[color-mix(in_srgb,var(--brand-primary)_55%,#514C3D)] [&::-webkit-scrollbar-thumb]:bg-clip-padding [&::-webkit-scrollbar-thumb]:transition-colors [&::-webkit-scrollbar-thumb]:duration-[160ms] [&::-webkit-scrollbar-thumb:hover]:bg-brand-primary [&::-webkit-scrollbar-thumb:hover]:bg-clip-padding"
            aria-live="off"
          >
            <div className="space-y-[5px]">
              {visibleHistory.map((event) => (
                <TerminalEvent
                  key={event.id}
                  event={event}
                  reduced={isStatic}
                  activeText={!isStatic && activeText?.id === event.id ? activeText : null}
                  activeChoice={!isStatic && activeChoice?.id === event.id ? activeChoice : null}
                  activeChoiceIndex={activeChoiceIndex}
                  activeSelections={activeSelections}
                  typingClip={typingClip}
                  cursorX={cursorX}
                />
              ))}
            </div>
          </div>
  
          <div className="flex items-center justify-between gap-3 border-t border-[#302E25] bg-[#191811] px-4 py-2.5 sm:px-5">
            <span className="font-mono text-[8px] uppercase tracking-[0.11em] text-[#777E86] sm:text-[9px]">
              NextJS Master Setup
            </span>
            <span className="font-mono text-[8px] text-[#777E86] sm:text-[9px]">
              Illustrative CLI session
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
