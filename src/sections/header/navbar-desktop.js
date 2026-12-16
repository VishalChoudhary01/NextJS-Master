"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight02Icon } from "@animateicons/react/huge";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Button } from "@/components/common/button";
import { Logo } from "@/components/shared/logo";
import { useBrandIntro } from "@/components/shared/brand-intro-provider";
import { mainNav } from "@/data/navigation";

export function NavbarDesktop({ activeSection }) {
  const prefersReducedMotion = useReducedMotion();
  const { logoTransferred } = useBrandIntro();

  return (
    <div className="relative flex h-full w-full items-center">
      <Link
        href="/"
        data-brand-logo-target
        style={{ visibility: logoTransferred || prefersReducedMotion ? "visible" : "hidden" }}
        className="relative z-10 flex w-max shrink-0 items-center whitespace-nowrap rounded-[4px] outline-none focus-visible:ring-2 focus-visible:ring-brand-primary motion-reduce:!visible"
        aria-label="Next.js Master home"
      >
        <Logo size="default" />
      </Link>

      <nav
        aria-label="Primary"
        className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-1 lg:flex"
      >
        {mainNav.map((item) => {
          const isActive = activeSection === item.href.replace("#", "");

          return (
            <a
              key={item.href}
              href={item.href}
              aria-current={isActive ? "location" : undefined}
              className={[
                "group relative inline-flex min-h-11 items-center px-4 text-[12px] tracking-[0.005em] transition-colors duration-200 xl:px-[18px]",
                "focus-visible:rounded-[3px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary",
                isActive
                  ? "font-semibold text-brand-primary"
                  : "font-medium text-muted hover:text-foreground",
              ].join(" ")}
            >
              <span className="relative z-10">{item.label}</span>

              {isActive ? (
                <motion.span
                  layoutId="desktop-primary-active-marker"
                  aria-hidden="true"
                  className="absolute bottom-[3px] left-1/2 h-[2px] w-6 -translate-x-1/2 rounded-full bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to shadow-[0_1px_8px_var(--button-solid-shadow)]"
                  transition={
                    prefersReducedMotion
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
              ) : (
                <span
                  aria-hidden="true"
                  className="absolute bottom-[3px] left-1/2 h-px w-3 -translate-x-1/2 origin-center scale-x-0 rounded-full bg-brand-primary/65 opacity-0 transition-[transform,opacity] duration-200 group-hover:scale-x-100 group-hover:opacity-100"
                />
              )}
            </a>
          );
        })}
      </nav>

      <div className="ml-auto hidden items-center gap-3 lg:flex xl:gap-4">
        <ThemeToggle />
        <span aria-hidden="true" className="h-5 w-px bg-border/80" />
        <Button
          href="#get-started"
          size="sm"
          variant="solid"
          className="min-h-10 px-4"
          trailingIcon={<ArrowRight02Icon size={14} duration={0.48} />}
        >
          Get started
        </Button>
      </div>
    </div>
  );
}
