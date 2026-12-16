"use client";

import { useId, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { MessageCircleQuestion, Plus } from "lucide-react";
import { Container } from "@/components/common/container";
import { SectionEyebrow } from "@/components/shared/section-eyebrow";
import { siteConfig } from "@/config/site";

const questions = [
  {
    question: "What is NextJS Master?",
    answer:
      "NextJS Master is an interactive command-line generator for creating Next.js applications from project-specific choices. It uses create-next-app for the base application, then conditionally adds the selected dependencies, configuration, providers, components and application structure.",
  },
  {
    question: "Which project types can it generate?",
    answer:
      "The CLI supports three project types: a single-page landing page, a multi-page website, and a dashboard application. You can also choose the landing-page sections, website pages or dashboard features that belong in the generated project.",
  },
  {
    question: "Can I choose JavaScript or TypeScript?",
    answer:
      "Yes. Select JavaScript or TypeScript in the wizard, or pass --js or --ts when starting the CLI. Generated files and optional shadcn/ui components follow the language you choose.",
  },
  {
    question: "Which styling systems and package managers are supported?",
    answer:
      "Choose Tailwind CSS v4 or Global CSS for styling. The generated project can use npm, pnpm, Yarn or Bun. shadcn/ui currently requires the Tailwind CSS v4 option; the unsupported Global CSS combination is rejected during configuration preflight.",
  },
  {
    question: "Can I use Redux Toolkit and Zustand together?",
    answer:
      "Yes. Redux Toolkit and Zustand are independent selections. You can include Redux Toolkit, Zustand, both libraries, or neither. TanStack React Query is a separate option for server-state management.",
  },
  {
    question: "Which optional integrations are available?",
    answer:
      "Depending on your choices, the generator can add Motion, Lenis, next-themes, Redux Toolkit, Zustand, TanStack React Query, React Hook Form, Zod, React Icons, Lucide React, clsx, tailwind-merge and selected shadcn/ui primitives. Optional packages are not added simply because the CLI supports them.",
  },
  {
    question: "How does NextJS Master validate a generated project?",
    answer:
      "The CLI generates the project in a temporary staging directory. It checks generated files and imports, verifies selected packages, runs a Next.js production build, runs TypeScript type checking for TypeScript projects, and runs the selected ESLint or Biome checks. It promotes the project to the requested destination only after the applicable checks pass.",
  },
  {
    question: "How do I start a project?",
    answer:
      "Use Node.js 20.12.0 or newer, then run npx nextjs-master-setup@latest my-project. Follow the interactive prompts. After generation, change into the project directory and start it with the development command for the package manager you selected, such as npm run dev.",
  },
];

const easing = [0.22, 1, 0.36, 1];

const headerStagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.075,
      delayChildren: 0.035,
    },
  },
};

const listStagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.045,
      delayChildren: 0.04,
    },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 9 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.42, ease: easing },
  },
};

const staticReveal = {
  hidden: { opacity: 1, y: 0 },
  visible: { opacity: 1, y: 0 },
};

export function ProductFaqSection() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [openItems, setOpenItems] = useState({});
  const faqId = useId();

  const revealVariants = prefersReducedMotion ? staticReveal : fadeUp;
  const staggerVariants = prefersReducedMotion
    ? { hidden: {}, visible: {} }
    : headerStagger;
  const listVariants = prefersReducedMotion
    ? { hidden: {}, visible: {} }
    : listStagger;

  function toggleQuestion(index) {
    setOpenItems((current) => ({
      ...current,
      [index]: !current[index],
    }));
  }

  return (
    <section
      id="product-faq"
      aria-labelledby="product-faq-heading"
      className="bg-background py-14 sm:py-16 lg:py-20"
    >
      <Container>
        <div className="grid gap-7 sm:gap-8 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] lg:items-start lg:gap-16">
          <motion.header
            variants={staggerVariants}
            initial={prefersReducedMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="max-w-xl"
          >
            <SectionEyebrow
              icon={MessageCircleQuestion}
              label="Product questions"
              tone="accent"
              variants={revealVariants}
              className="mb-3 sm:mb-4"
            />

            <motion.h2
              id="product-faq-heading"
              variants={revealVariants}
              className="max-w-[18ch] text-section-heading font-semibold leading-[1.08] tracking-[-0.05em] text-foreground"
            >
              Clear answers before you generate.
            </motion.h2>

            <motion.p
              variants={revealVariants}
              className="mt-3 max-w-md text-[14px] leading-[1.75] text-muted sm:mt-4 sm:text-[15px]"
            >
              Learn what the CLI creates, which tools you can select, and how
              it checks the generated Next.js project.
            </motion.p>

            <motion.div
              variants={revealVariants}
              className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1 text-[12px] font-semibold sm:mt-5"
            >
              <a
                href={siteConfig.links.npm}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-9 items-center text-brand-primary underline-offset-4 transition-colors hover:underline focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
              >
                View the npm package
              </a>
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-9 items-center text-muted underline-offset-4 transition-colors hover:text-foreground hover:underline focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
              >
                Explore the source
              </a>
            </motion.div>
          </motion.header>

          <motion.div
            variants={listVariants}
            initial={prefersReducedMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.12 }}
            className="min-w-0 border-t border-border/75"
          >
            {questions.map((item, index) => {
              const isOpen = Boolean(openItems[index]);
              const buttonId = `${faqId}-question-${index}`;
              const panelId = `${faqId}-answer-${index}`;

              return (
                <motion.div
                  key={item.question}
                  variants={revealVariants}
                  className="border-b border-border/75"
                >
                  <h3 className="m-0">
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleQuestion(index)}
                      className="group flex min-h-12 w-full items-center justify-between gap-4 py-3.5 text-left text-[13px] font-semibold leading-[1.5] text-foreground outline-none transition-colors duration-200 hover:text-brand-primary focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-brand-primary sm:gap-5 sm:py-4 sm:text-[14px]"
                    >
                      <span className="flex min-w-0 items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="w-6 shrink-0 pt-px font-mono text-[10px] font-medium tabular-nums text-brand-primary/75 sm:text-[11px]"
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="min-w-0">{item.question}</span>
                      </span>

                      <motion.span
                        aria-hidden="true"
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : { duration: 0.24, ease: easing }
                        }
                        className="inline-flex size-7 shrink-0 items-center justify-center text-muted"
                      >
                        <Plus size={17} strokeWidth={1.6} />
                      </motion.span>
                    </button>
                  </h3>

                  <motion.div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    aria-hidden={!isOpen}
                    inert={!isOpen}
                    initial={false}
                    animate={{
                      height: isOpen ? "auto" : 0,
                      opacity: isOpen ? 1 : 0,
                      y: isOpen ? 0 : -3,
                    }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : {
                            height: { duration: 0.34, ease: easing },
                            opacity: { duration: isOpen ? 0.24 : 0.16, ease: easing },
                            y: { duration: 0.24, ease: easing },
                          }
                    }
                    className="overflow-hidden"
                  >
                    <p className="max-w-[680px] pb-4 pl-9 pr-2 text-[12px] leading-[1.8] text-muted sm:pb-5 sm:pl-11 sm:pr-8 sm:text-[13px]">
                      {item.answer}
                    </p>
                  </motion.div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
