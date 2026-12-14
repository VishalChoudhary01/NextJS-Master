"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Logo } from "@/components/shared/logo";
import { SiGithub, SiNpm } from "react-icons/si";
import { mainNav } from "@/data/navigation";

const githubUrl = "https://github.com/VishalChoudhary01/NextJS-Master";
const npmUrl = "https://www.npmjs.com/package/nextjs-master-setup";

export function NavbarDesktop({ activeSection }) {
  return (
    <>
      <Link
        href="/"
        className="mr-7 flex w-max shrink-0 items-center whitespace-nowrap"
        aria-label="NextJS Master home"
      >
        <Logo size="default" />
      </Link>

      <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex">
        {mainNav.map((item) => {
          const isActive = activeSection === item.href.replace("#", "");
          return (
            <a
              key={item.href}
              href={item.href}
              aria-current={isActive ? "location" : undefined}
              className={
                "relative rounded-[3px] px-3 py-2 text-[12px] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary " +
                (isActive ? "font-semibold text-foreground" : "text-muted hover:text-foreground")
              }
            >
              {item.label}
              <span
                className={
                  "absolute bottom-0 left-3 right-3 h-px origin-left bg-brand-primary transition-transform duration-200 " +
                  (isActive ? "scale-x-100" : "scale-x-0")
                }
              />
            </a>
          );
        })}
      </nav>

      <div className="hidden flex-1 lg:block" />

      <div className="hidden items-center gap-3 lg:flex">
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[12px] text-muted transition-colors hover:text-foreground"
        >
          <SiGithub size={13} aria-hidden="true" />
          GitHub
          <ArrowUpRight size={12} aria-hidden="true" />
        </a>
        <a
          href={npmUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[12px] text-muted transition-colors hover:text-foreground"
        >
          <SiNpm size={16} aria-hidden="true" />
          npm
          <ArrowUpRight size={12} aria-hidden="true" />
        </a>
        <ThemeToggle />
        <a
          href="#explore-wizard"
          className="ml-1 inline-flex min-h-10 items-center gap-2 rounded-[4px] bg-brand-primary px-4 py-2 text-[12px] font-semibold text-brand-primary-foreground transition-colors hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          Explore setup
          <ArrowRight size={13} aria-hidden="true" />
        </a>
      </div>
    </>
  );
}
