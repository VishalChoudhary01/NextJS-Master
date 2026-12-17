"use client";

import { useState, useEffect, useLayoutEffect, useCallback, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { NavbarDesktop } from "./navbar-desktop";
import { NavbarMobileMenu } from "./navbar-mobile-menu";
import { mainNav } from "@/data/navigation";

export function Navbar({ npmVersion = null }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState(null);
  const menuButtonRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 8);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const headings = mainNav
      .map((item) => document.getElementById(item.href.replace("#", "")))
      .filter(Boolean);

    if (!headings.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveSection(visible[0].target.id);
      },
      { rootMargin: "-92px 0px -58% 0px", threshold: 0 }
    );

    headings.forEach((heading) => observer.observe(heading));
    return () => observer.disconnect();
  }, []);

  const closeMobileMenu = useCallback(() => {
    setMobileOpen(false);
    menuButtonRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;

    function handleKeyDown(event) {
      if (event.key === "Escape") closeMobileMenu();
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen, closeMobileMenu]);


  useLayoutEffect(() => {
    if (!mobileOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen || !mobileMenuRef.current) return undefined;

    const menu = mobileMenuRef.current;
    const focusable = menu.querySelectorAll(
      'a[href], button:not([disabled]):not([tabindex="-1"]), [tabindex]:not([tabindex="-1"])'
    );
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    function handleTab(event) {
      if (event.key !== "Tab" || !first || !last) return;

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    menu.addEventListener("keydown", handleTab);
    first?.focus();
    return () => menu.removeEventListener("keydown", handleTab);
  }, [mobileOpen]);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-[4px] focus:bg-brand-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-brand-primary-foreground"
      >
        Skip to content
      </a>

      <motion.header
        initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className={[
          "sticky top-0 z-50 isolate border-b backdrop-blur-xl transition-[background-color,border-color,box-shadow] duration-300",
          "after:pointer-events-none after:absolute after:inset-x-0 after:bottom-[-1px] after:h-px after:bg-gradient-to-r after:from-transparent after:via-brand-primary/20 after:to-transparent",
          scrolled
            ? "border-border/80 bg-background/95 shadow-[0_12px_34px_-27px_rgba(20,19,15,0.62)]"
            : "border-border/60 bg-background/88 shadow-[0_8px_28px_-26px_rgba(20,19,15,0.34)]",
          "dark:shadow-[0_12px_36px_-30px_rgba(0,0,0,0.9)]",
        ].join(" ")}
      >
        <div className="relative mx-auto flex h-[66px] w-full max-w-[1600px] items-center px-4 sm:px-7 lg:h-[78px] lg:px-10 xl:px-14 2xl:px-16">
          <NavbarDesktop activeSection={activeSection} />

          <div className="ml-auto flex items-center gap-2 lg:hidden">
            <ThemeToggle />
            <span aria-hidden="true" className="mx-0.5 h-5 w-px bg-border/80" />
            <button
              ref={menuButtonRef}
              type="button"
              aria-expanded={mobileOpen}
              aria-haspopup="dialog"
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
              onClick={() => setMobileOpen((previous) => !previous)}
              className="group inline-flex min-h-11 min-w-11 items-center justify-center gap-2 bg-transparent px-1 text-foreground transition-colors duration-200 hover:text-brand-primary focus-visible:rounded-[3px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
            >
              <span
                aria-hidden="true"
                className="relative inline-flex size-[18px] shrink-0 items-center justify-center"
              >
                <motion.span
                  animate={{
                    y: mobileOpen ? 4.5 : 0,
                    rotate: mobileOpen ? 45 : 0,
                  }}
                  transition={{
                    duration: prefersReducedMotion ? 0.01 : 0.24,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="absolute left-px top-[3px] h-[1.5px] w-4 rounded-full bg-current"
                />
                <motion.span
                  animate={{
                    opacity: mobileOpen ? 0 : 1,
                    scaleX: mobileOpen ? 0.35 : 1,
                  }}
                  transition={{
                    duration: prefersReducedMotion ? 0.01 : 0.16,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="absolute left-px top-1/2 h-[1.5px] w-4 -translate-y-1/2 rounded-full bg-current"
                />
                <motion.span
                  animate={{
                    y: mobileOpen ? -4.5 : 0,
                    rotate: mobileOpen ? -45 : 0,
                  }}
                  transition={{
                    duration: prefersReducedMotion ? 0.01 : 0.24,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="absolute bottom-[3px] left-px h-[1.5px] w-4 rounded-full bg-current"
                />
              </span>

              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={mobileOpen ? "close" : "menu"}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 3 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -3 }}
                  transition={{ duration: prefersReducedMotion ? 0.01 : 0.16 }}
                  className="min-w-[2.8rem] text-left font-mono text-[10px] font-semibold uppercase tracking-[0.13em]"
                >
                  {mobileOpen ? "Close" : "Menu"}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </div>

      </motion.header>

      <NavbarMobileMenu
        mobileOpen={mobileOpen}
        mobileMenuRef={mobileMenuRef}
        activeSection={activeSection}
        closeMobileMenu={closeMobileMenu}
        prefersReduced={prefersReducedMotion}
      />
    </>
  );
}
