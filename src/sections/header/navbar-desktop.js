"use client";

import Link from "next/link";
import { ArrowRight02Icon } from "@animateicons/react/huge";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Button } from "@/components/common/button";
import { Logo } from "@/components/shared/logo";
import { mainNav } from "@/data/navigation";

export function NavbarDesktop({ activeSection }) {
  return (
    <div className="relative flex h-full w-full items-center">
      <Link
        href="/"
        className="relative z-10 flex w-max shrink-0 items-center whitespace-nowrap rounded-[4px] outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
        aria-label="NextJS Master home"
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
                "group relative inline-flex min-h-10 items-center rounded-[4px] border px-3.5 text-[12px] tracking-[0.005em] transition-[background-color,border-color,color] duration-200 xl:px-4",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary",
                isActive
                  ? "border-border/65 bg-surface/75 font-semibold text-foreground"
                  : "border-transparent font-medium text-muted hover:border-border/50 hover:bg-surface/55 hover:text-foreground",
              ].join(" ")}
            >
              {item.label}
              <span
                aria-hidden="true"
                className={[
                  "absolute inset-x-3.5 bottom-[5px] h-px origin-left bg-brand-primary transition-transform duration-200 xl:inset-x-4",
                  isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-60",
                ].join(" ")}
              />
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
