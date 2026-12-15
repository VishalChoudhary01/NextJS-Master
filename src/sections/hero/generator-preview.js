"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { terminalCommands, terminalStaticLines } from "./terminal-commands";

const toneClasses = {
  prompt: "text-[#7CB6CF]",
  answer: "text-[#E3E6E8]",
  info: "text-[#80B5C8]",
  package: "text-[#B7C0C7]",
  step: "text-[#C3C8CE]",
  success: "text-[#91BD9C]",
  strong: "font-semibold text-[#F0F1F2]",
  muted: "text-[#858B93]",
};

function TerminalLine({ line, reduced = false }) {
  const className =
    "whitespace-pre-wrap break-words font-mono text-[10px] leading-[1.75] sm:text-[11px] xl:text-[11.5px] " +
    (toneClasses[line.tone] || toneClasses.muted);

  if (reduced) return <div className={className}>{line.text}</div>;

  return (
    <motion.div
      initial={{ opacity: 0, y: 3 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {line.text}
    </motion.div>
  );
}

export function GeneratorPreview() {
  const prefersReducedMotion = useReducedMotion();
  const [history, setHistory] = useState([]);
  const [activeCommand, setActiveCommand] = useState(null);
  const [phase, setPhase] = useState("starting");
  const viewportRef = useRef(null);
  const shouldFollowRef = useRef(true);
  const cycleRef = useRef(0);

  useEffect(() => {
    if (prefersReducedMotion) {
      shouldFollowRef.current = false;
      const timer = window.setTimeout(() => {
        setHistory(terminalStaticLines);
        setActiveCommand(null);
        setPhase("paused");
      }, 0);
      return () => window.clearTimeout(timer);
    }

    let stopped = false;
    const timers = new Set();

    const wait = (duration) =>
      new Promise((resolve) => {
        const timer = window.setTimeout(() => {
          timers.delete(timer);
          resolve();
        }, duration);
        timers.add(timer);
      });

    async function playSequence() {
      while (!stopped) {
        const cycle = cycleRef.current + 1;
        cycleRef.current = cycle;
        setHistory([]);
        setActiveCommand(null);
        setPhase("running");

        await wait(520);
        if (stopped) return;

        for (let commandIndex = 0; commandIndex < terminalCommands.length; commandIndex += 1) {
          const entry = terminalCommands[commandIndex];
          let typed = "";

          setPhase("typing");
          setActiveCommand({ text: "", commandIndex });

          for (let characterIndex = 0; characterIndex < entry.command.length; characterIndex += 1) {
            const character = entry.command[characterIndex];
            const typingDelay =
              entry.typingSpeed + (character === " " ? 18 : character === "/" ? 12 : 0);

            await wait(typingDelay);
            if (stopped) return;

            typed += character;
            setActiveCommand({ text: typed, commandIndex });
          }

          setHistory((previous) => [
            ...previous,
            {
              id: "cycle-" + cycle + "-command-" + commandIndex,
              type: "command",
              text: entry.command,
            },
          ]);
          setActiveCommand(null);
          setPhase("output");

          for (let lineIndex = 0; lineIndex < entry.output.length; lineIndex += 1) {
            const outputLine = entry.output[lineIndex];
            await wait(outputLine.delay ?? 105);
            if (stopped) return;

            setHistory((previous) => [
              ...previous,
              {
                ...outputLine,
                id: "cycle-" + cycle + "-output-" + commandIndex + "-" + lineIndex,
                type: "output",
              },
            ]);
          }

          setPhase("pause");
          await wait(entry.pauseAfter ?? 460);
          if (stopped) return;
        }

        setPhase("complete");
        await wait(1900);
      }
    }

    playSequence();

    return () => {
      stopped = true;
      timers.forEach((timer) => window.clearTimeout(timer));
      timers.clear();
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport || !shouldFollowRef.current) return;
    viewport.scrollTop = viewport.scrollHeight;
  }, [history, activeCommand]);

  function handleViewportScroll() {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const distanceFromBottom =
      viewport.scrollHeight - viewport.scrollTop - viewport.clientHeight;
    shouldFollowRef.current = distanceFromBottom < 36;
  }

  const isReduced = Boolean(prefersReducedMotion);
  const isStatic = isReduced || phase === "paused";

  return (
    <div className="relative w-full min-w-0">
      <div
        id="hero-terminal"
        role="region"
        aria-label="Animated example session of the NextJS Master Setup command-line interface"
        className="hero-terminal cli-terminal"
      >
        <div className="cli-terminal__chrome flex items-center justify-between gap-3 px-4 py-3.5 sm:px-5">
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
            <span
              aria-hidden="true"
              className={
                "size-[6px] rounded-full " +
                (phase === "complete" || isStatic ? "bg-[#91BD9C]" : "bg-[#91BD9C] cli-terminal__status-dot")
              }
            />
            <span>{isStatic ? "static" : phase === "complete" ? "ready" : "running"}</span>
          </div>
        </div>

        <div
          ref={viewportRef}
          onScroll={handleViewportScroll}
          className="cli-terminal__viewport h-[390px] overflow-y-auto px-4 py-4.5 sm:h-[430px] sm:px-5 sm:py-5 xl:h-[470px]"
          aria-live="off"
        >
          <div className="space-y-[2px]">
            {(isStatic ? terminalStaticLines : history).map((line) => {
              if (line.type === "command") {
                return (
                  <motion.div
                    key={line.id}
                    initial={isReduced ? false : { opacity: 0, y: 3 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.16 }}
                    className="flex min-w-0 items-start gap-2 font-mono text-[10px] leading-[1.75] text-[#F0F1F2] sm:text-[11px] xl:text-[11.5px]"
                  >
                    <span className="shrink-0 select-none text-[#A8B0B8]">$</span>
                    <span className="min-w-0 whitespace-pre-wrap break-all">{line.text}</span>
                  </motion.div>
                );
              }
              return <TerminalLine key={line.id} line={line} reduced={isReduced} />;
            })}

            {!isStatic && activeCommand ? (
              <div className="flex min-w-0 items-start gap-2 font-mono text-[10px] leading-[1.75] text-[#F0F1F2] sm:text-[11px] xl:text-[11.5px]">
                <span className="shrink-0 select-none text-[#A8B0B8]">$</span>
                <span className="min-w-0 whitespace-pre-wrap break-all">
                  {activeCommand.text}
                  <span className="cli-terminal__cursor" aria-hidden="true" />
                </span>
              </div>
            ) : null}

            {!isStatic && !activeCommand && phase !== "complete" ? (
              <div className="flex items-center gap-2 font-mono text-[10px] leading-[1.75] text-[#F0F1F2] sm:text-[11px]">
                <span className="text-[#A8B0B8]">$</span>
                <span className="cli-terminal__cursor" aria-hidden="true" />
              </div>
            ) : null}

            {!isStatic && phase === "complete" ? (
              <div className="font-mono text-[9px] leading-[1.8] text-[#858B93]">
                Session replay restarting…
              </div>
            ) : null}
          </div>
        </div>

        <div className="cli-terminal__footer flex items-center justify-between gap-3 px-4 py-2.5 sm:px-5">
          <span className="font-mono text-[8px] uppercase tracking-[0.11em] text-[#777E86] sm:text-[9px]">
            NextJS Master Setup
          </span>
          <span className="font-mono text-[8px] text-[#777E86] sm:text-[9px]">
            Illustrative CLI replay
          </span>
        </div>
      </div>
    </div>
  );
}
