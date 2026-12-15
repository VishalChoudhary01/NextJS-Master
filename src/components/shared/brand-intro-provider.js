"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { LayoutGroup, motion, useReducedMotion } from "motion/react";
import { Logo } from "@/components/shared/logo";

export const BRAND_INTRO_LOGO_LAYOUT_ID = "nextjs-master-brand-lockup";

const introEase = [0.22, 1, 0.36, 1];

const BrandIntroContext = createContext(null);

function BrandIntroLoader({
  introComplete,
  onIntroComplete,
  prefersReducedMotion,
}) {
  const [curtainRemoved, setCurtainRemoved] = useState(false);

  if (prefersReducedMotion || (introComplete && curtainRemoved)) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className={[
        "pointer-events-auto fixed inset-0 z-[120] overflow-hidden motion-reduce:hidden",
        introComplete ? "pointer-events-none" : "",
      ].join(" ")}
    >
      <motion.div
        className="absolute inset-0 bg-background"
        initial={false}
        animate={{
          clipPath: introComplete
            ? "inset(0 0 100% 0)"
            : "inset(0 0 0 0)",
        }}
        transition={
          introComplete
            ? { duration: 0.84, ease: [0.76, 0, 0.24, 1] }
            : { duration: 0 }
        }
        onAnimationComplete={() => {
          if (introComplete) setCurtainRemoved(true);
        }}
      />

      {!introComplete ? (
        <motion.div
          className="absolute inset-0 grid place-items-center px-6"
          initial={{
            opacity: 0,
            y: 14,
            scale: 0.955,
            filter: "blur(7px)",
          }}
          animate={{
            opacity: 1,
            y: 0,
            scale: 1,
            filter: "blur(0px)",
          }}
          transition={{
            duration: 0.78,
            delay: 0.08,
            ease: introEase,
          }}
          onAnimationComplete={onIntroComplete}
        >
          <div className="flex flex-col items-center">
            <Logo
              size="large"
              layoutId={BRAND_INTRO_LOGO_LAYOUT_ID}
            />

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

            <motion.span
              className="mt-3 font-mono text-[8px] font-medium uppercase tracking-[0.22em] text-muted"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.42,
                delay: 0.34,
                ease: introEase,
              }}
            >
              Choose first · build with intent
            </motion.span>
          </div>
        </motion.div>
      ) : null}
    </div>
  );
}

export function BrandIntroProvider({ children }) {
  const prefersReducedMotion = useReducedMotion();
  const [introComplete, setIntroComplete] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) setIntroComplete(true);
  }, [prefersReducedMotion]);

  const completeIntro = useCallback(() => {
    setIntroComplete(true);
  }, []);

  const contextValue = useMemo(
    () => ({ introComplete }),
    [introComplete],
  );

  return (
    <BrandIntroContext.Provider value={contextValue}>
      <LayoutGroup id="nextjs-master-brand-intro">
        <BrandIntroLoader
          introComplete={introComplete}
          onIntroComplete={completeIntro}
          prefersReducedMotion={prefersReducedMotion}
        />
        {children}
      </LayoutGroup>
    </BrandIntroContext.Provider>
  );
}

export function useBrandIntro() {
  const context = useContext(BrandIntroContext);
  return context ?? { introComplete: true };
}
