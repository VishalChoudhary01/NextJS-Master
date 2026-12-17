"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowRight02Icon } from "@animateicons/react/huge";
import { mainNav } from "@/data/navigation";
import { Button } from "@/components/common/button";

const ease = [0.22, 1, 0.36, 1];

/**
 * Full-height mobile navigation. The trigger remains in the sticky header,
 * so the close action is always visible and unambiguous.
 */
export function NavbarMobileMenu({
  mobileOpen,
  mobileMenuRef,
  activeSection,
  closeMobileMenu,
  prefersReduced,
}) {
  return (
    <AnimatePresence initial={false}>
      {mobileOpen && (
        <motion.div
          key="mobile-navigation-layer"
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: prefersReduced ? 0.01 : 0.2, ease }}
          className="fixed inset-x-0 bottom-0 top-[66px] z-40 lg:hidden"
        >
          <motion.button
            type="button"
            tabIndex={-1}
            aria-label="Close navigation"
            onClick={closeMobileMenu}
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReduced ? 0.01 : 0.2 }}
            className="absolute inset-0 cursor-default bg-foreground/8 backdrop-blur-[3px] dark:bg-black/28"
          />

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{
              duration: prefersReduced ? 0.01 : 0.3,
              ease,
            }}
            className="absolute inset-0 mx-auto w-full max-w-[820px]"
          >
            <div
              id="mobile-navigation"
              ref={mobileMenuRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="mobile-navigation-title"
              className="flex h-full w-full flex-col overflow-y-auto overscroll-contain border-t border-border/60 bg-background/80 shadow-[0_28px_60px_-34px_rgba(20,19,15,0.52)] backdrop-blur-2xl supports-[backdrop-filter]:bg-background/68 dark:bg-background/72 dark:supports-[backdrop-filter]:bg-background/62"
            >
              <nav aria-label="Primary" className="flex min-h-full flex-1 flex-col">
                <div className="mx-auto flex min-h-full w-full max-w-[720px] flex-1 flex-col px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-7 sm:px-8 sm:pt-9">
                  <header className="mb-6 sm:mb-8">
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-muted">
                        Explore Next.js Master
                      </span>
                      <span className="font-mono text-[9px] tabular-nums tracking-[0.12em] text-muted/75">
                        {String(mainNav.length).padStart(2, "0")} SECTIONS
                      </span>
                    </div>

                    <h2
                      id="mobile-navigation-title"
                      className="mt-3 text-[clamp(1.8rem,7vw,2.35rem)] font-semibold leading-[1.04] tracking-[-0.055em] text-foreground"
                    >
                      Explore the platform.
                    </h2>
                    <p className="mt-2 text-[13px] leading-relaxed text-muted">
                      Jump to the part you want to explore.
                    </p>
                  </header>

                  <ul className="grid grid-cols-1" role="list">
                    {mainNav.map((item, index) => {
                      const isActive =
                        activeSection === item.href.replace("#", "");

                      return (
                        <motion.li
                          key={item.href}
                          initial={prefersReduced ? false : { opacity: 0, y: 9 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            delay: prefersReduced ? 0 : 0.035 + index * 0.045,
                            duration: prefersReduced ? 0.01 : 0.24,
                            ease,
                          }}
                        >
                          <a
                            href={item.href}
                            onClick={closeMobileMenu}
                            aria-current={isActive ? "location" : undefined}
                            className={[
                              "group relative flex min-h-[70px] items-center gap-4 border-b border-border/55 px-3 py-3 transition-[background-color,color] duration-200",
                              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-primary",
                              isActive
                                ? "bg-brand-primary/5 font-semibold text-foreground"
                                : "font-medium text-muted hover:bg-surface-raised/65 hover:text-foreground",
                            ].join(" ")}
                          >
                            {isActive && (
                              <motion.span
                                layoutId="mobile-primary-active-marker"
                                aria-hidden="true"
                                className="absolute bottom-3 left-0 top-3 w-[2px] rounded-full bg-gradient-to-b from-brand-gradient-from to-brand-gradient-to"
                                transition={
                                  prefersReduced
                                    ? { layout: { duration: 0 } }
                                    : {
                                        layout: {
                                          type: "spring",
                                          stiffness: 430,
                                          damping: 34,
                                          mass: 0.72,
                                        },
                                      }
                                }
                              />
                            )}

                            <span
                              className={[
                                "w-8 shrink-0 font-mono text-[10px] tabular-nums tracking-[0.08em] transition-colors duration-200",
                                isActive
                                  ? "text-brand-primary"
                                  : "text-muted/70 group-hover:text-brand-primary/80",
                              ].join(" ")}
                            >
                              {String(index + 1).padStart(2, "0")}
                            </span>

                            <span className="text-[clamp(1.15rem,4.8vw,1.45rem)] tracking-[-0.035em]">
                              {item.label}
                            </span>

                            <span
                              aria-hidden="true"
                              className={[
                                "ml-auto inline-flex items-center justify-center transition-[color,transform] duration-200 group-hover:translate-x-1",
                                isActive
                                  ? "text-brand-primary"
                                  : "text-muted/65 group-hover:text-foreground",
                              ].join(" ")}
                            >
                              <ArrowRight02Icon size={18} duration={0.42} />
                            </span>
                          </a>
                        </motion.li>
                      );
                    })}
                  </ul>

                  <motion.aside
                    initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: prefersReduced ? 0 : 0.24,
                      duration: prefersReduced ? 0.01 : 0.28,
                      ease,
                    }}
                    className="mt-auto border-t border-border/70 pt-6 sm:pt-7"
                  >
                    <div className="mb-4">
                      <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.17em] text-muted">
                        Ready to build?
                      </span>
                      <h3 className="mt-2 text-[18px] font-semibold leading-tight tracking-[-0.035em] text-foreground">
                        Start with the right foundation.
                      </h3>
                      <p className="mt-1.5 text-[12px] leading-relaxed text-muted">
                        Configure a stack that fits the way you want to build.
                      </p>
                    </div>

                    <Button
                      href="#get-started"
                      onClick={closeMobileMenu}
                      size="md"
                      variant="solid"
                      fullWidth
                      className="w-full justify-center"
                      trailingIcon={<ArrowRight02Icon size={15} duration={0.42} />}
                    >
                      Get started
                    </Button>
                  </motion.aside>
                </div>
              </nav>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
