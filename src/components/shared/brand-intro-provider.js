"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { motion, useReducedMotion } from "motion/react";
import { Logo } from "@/components/shared/logo";

const introEase = [0.22, 1, 0.36, 1];
const BrandIntroContext = createContext(null);

function BrandIntroLoader({
  introComplete,
  onIntroComplete,
  prefersReducedMotion,
}) {
  const [phase, setPhase] = useState("brand");
  const [destination, setDestination] = useState(null);
  const logoFlightRef = useRef(null);

  const beginLogoTransfer = useCallback(() => {
    const sourceNode = logoFlightRef.current;
    const targetNode = document.querySelector("[data-brand-logo-target]");

    if (!sourceNode || !targetNode) {
      setPhase("reveal");
      return;
    }

    const source = sourceNode.getBoundingClientRect();
    const target = targetNode.getBoundingClientRect();

    if (!source.width || !source.height || !target.width || !target.height) {
      setPhase("reveal");
      return;
    }

    const sourceCenterX = source.left + source.width / 2;
    const sourceCenterY = source.top + source.height / 2;
    const targetCenterX = target.left + target.width / 2;
    const targetCenterY = target.top + target.height / 2;

    setDestination({
      x: targetCenterX - sourceCenterX,
      y: targetCenterY - sourceCenterY,
      scale: Math.min(
        target.width / source.width,
        target.height / source.height,
      ),
    });
    setPhase("transfer");
  }, []);

  const handleLogoAnimationComplete = useCallback(() => {
    if (phase === "brand") {
      beginLogoTransfer();
      return;
    }

    if (phase === "transfer") {
      // Keep the travelling logo parked above the curtain. The real header
      // logo stays hidden until the curtain has uncovered its exact position.
      setPhase("reveal");
    }
  }, [beginLogoTransfer, phase]);

  if (prefersReducedMotion || introComplete) return null;

  return (
    <div
      aria-hidden="true"
      className="brand-intro-loader pointer-events-auto fixed inset-0 z-[120] overflow-hidden motion-reduce:hidden"
    >
      <motion.div
        className="absolute inset-0 bg-background"
        initial={{ y: "0%" }}
        animate={{ y: phase === "reveal" ? "-100%" : "0%" }}
        transition={
          phase === "reveal"
            ? { duration: 0.92, ease: [0.76, 0, 0.24, 1] }
            : { duration: 0 }
        }
        onAnimationComplete={() => {
          if (phase === "reveal") onIntroComplete();
        }}
      />

      <div className="pointer-events-none absolute inset-0 grid place-items-center px-6">
        <div className="flex flex-col items-center">
          <motion.div
            ref={logoFlightRef}
            initial={{
              opacity: 0,
              y: 14,
              scale: 0.955,
              filter: "blur(7px)",
            }}
            animate={
              destination && (phase === "transfer" || phase === "reveal")
                ? {
                    opacity: 1,
                    x: destination.x,
                    y: destination.y,
                    scale: destination.scale,
                    filter: "blur(0px)",
                  }
                : {
                    opacity: 1,
                    x: 0,
                    y: 0,
                    scale: 1,
                    filter: "blur(0px)",
                  }
            }
            transition={
              phase === "transfer"
                ? { duration: 0.92, ease: introEase }
                : {
                    duration: 0.76,
                    delay: 0.08,
                    ease: introEase,
                  }
            }
            onAnimationComplete={handleLogoAnimationComplete}
            style={{ transformOrigin: "center center" }}
            className="relative z-[2] flex w-max items-center justify-center will-change-transform"
          >
            <Logo size="default" />
          </motion.div>

          <motion.div
            animate={
              phase === "brand"
                ? { opacity: 1, y: 0, filter: "blur(0px)" }
                : { opacity: 0, y: -7, filter: "blur(3px)" }
            }
            transition={{ duration: 0.32, ease: introEase }}
            className="flex flex-col items-center"
          >
            <motion.span
              className="mt-5 h-px w-16 origin-center bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to"
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 0.82, scaleX: 1 }}
              transition={{
                duration: 0.54,
                delay: 0.26,
                ease: introEase,
              }}
            />

            <span className="mt-3 font-mono text-[8px] font-medium uppercase tracking-[0.22em] text-muted">
              Choose first · build with intent
            </span>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export function BrandIntroProvider({ children }) {
  const prefersReducedMotion = useReducedMotion();
  const [introComplete, setIntroComplete] = useState(false);
  const [logoTransferred, setLogoTransferred] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) {
      setLogoTransferred(true);
      setIntroComplete(true);
    }
  }, [prefersReducedMotion]);

  const completeIntro = useCallback(() => {
    setLogoTransferred(true);
    setIntroComplete(true);
  }, []);

  const contextValue = useMemo(
    () => ({ introComplete, logoTransferred }),
    [introComplete, logoTransferred],
  );

  return (
    <BrandIntroContext.Provider value={contextValue}>
      <BrandIntroLoader
        introComplete={introComplete}
        onIntroComplete={completeIntro}
        prefersReducedMotion={prefersReducedMotion}
      />
      {children}
    </BrandIntroContext.Provider>
  );
}

export function useBrandIntro() {
  const context = useContext(BrandIntroContext);
  return context ?? { introComplete: true, logoTransferred: true };
}
