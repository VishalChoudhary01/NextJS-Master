"use client";

import { useId, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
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
  const [openIndex, setOpenIndex] = useState(null);
  const faqId = useId();
  const faqPanelRef = useRef(null);
  const faqPanelInView = useInView(faqPanelRef, { amount: 0.12 });

  const revealVariants = prefersReducedMotion ? staticReveal : fadeUp;
  const staggerVariants = prefersReducedMotion
    ? { hidden: {}, visible: {} }
    : headerStagger;
  const listVariants = prefersReducedMotion
    ? { hidden: {}, visible: {} }
    : listStagger;

  function toggleQuestion(index) {
    setOpenIndex((current) => (current === index ? null : index));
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

          <div className="relative min-w-0 pb-2 pr-2 sm:pb-3 sm:pr-3">
            <div
              aria-hidden="true"
              className="absolute inset-x-2 bottom-0 top-3 rounded-[8px] border border-border/60 bg-surface/75 sm:inset-x-3 sm:top-4"
            />

            <motion.div
              ref={faqPanelRef}
              variants={listVariants}
              initial={prefersReducedMotion ? false : "hidden"}
              whileInView="visible"
              viewport={{ once: true, amount: 0.12 }}
              className="relative isolate overflow-hidden rounded-[8px] bg-border-strong p-[2px] shadow-[0_24px_58px_-44px_rgba(25,26,29,0.36)] dark:shadow-[0_24px_58px_-40px_rgba(0,0,0,0.58)]"
            >
              {!prefersReducedMotion ? (
                <motion.div
                  aria-hidden="true"
                  initial={{ left: "50%", top: "0%" }}
                  animate={
                    faqPanelInView
                      ? {
                          left: ["50%", "100%", "100%", "100%", "50%", "0%", "0%", "0%", "50%"],
                          top: ["0%", "0%", "50%", "100%", "100%", "100%", "50%", "0%", "0%"],
                        }
                      : { left: "50%", top: "0%" }
                  }
                  transition={
                    faqPanelInView
                      ? {
                          duration: 12,
                          ease: [0.37, 0, 0.63, 1],
                          repeat: Infinity,
                        }
                      : { duration: 0.2, ease: easing }
                  }
                  className="pointer-events-none absolute left-1/2 top-0 z-0 size-[220px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(235,196,93,0.98)_0%,rgba(195,154,67,0.55)_27%,rgba(195,154,67,0.14)_54%,transparent_72%)] opacity-90"
                />
              ) : null}

              <div className="relative z-10 overflow-hidden rounded-[6px] border border-border/80 bg-card">
                {questions.map((item, index) => {
                const isOpen = openIndex === index;
                const buttonId = `${faqId}-question-${index}`;
                const panelId = `${faqId}-answer-${index}`;

                return (
                  <motion.div
                    key={item.question}
                    layout={!prefersReducedMotion}
                    variants={revealVariants}
                    className="relative border-b border-border/65 last:border-b-0"
                  >
                    {isOpen ? (
                      <motion.div
                        layoutId={`${faqId}-active-question`}
                        transition={{
                          layout: {
                            duration: prefersReducedMotion ? 0 : 0.34,
                            ease: easing,
                          },
                        }}
                        aria-hidden="true"
                        className="absolute inset-y-1 inset-x-2 z-0 overflow-hidden rounded-[6px] bg-border-strong/90 p-[2px] shadow-[0_8px_22px_-18px_rgba(235,196,93,0.42)] sm:inset-x-2.5"
                      >
                        {!prefersReducedMotion ? (
                          <motion.span
                            initial={{ left: "50%", top: "0%" }}
                            animate={{
                              left: ["50%", "100%", "100%", "100%", "50%", "0%", "0%", "0%", "50%"],
                              top: ["0%", "0%", "50%", "100%", "100%", "100%", "50%", "0%", "0%"],
                            }}
                            transition={{
                              duration: 12,
                              ease: [0.37, 0, 0.63, 1],
                              repeat: Infinity,
                            }}
                            className="pointer-events-none absolute left-1/2 top-0 size-[220px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(235,196,93,0.98)_0%,rgba(195,154,67,0.55)_27%,rgba(195,154,67,0.14)_54%,transparent_72%)] opacity-90"
                          />
                        ) : null}
                        <span className="absolute inset-[2px] z-10 rounded-[4px] bg-surface/95 ring-1 ring-inset ring-border/50" />
                      </motion.div>
                    ) : null}

                    {isOpen ? (
                      <motion.span
                        aria-hidden="true"
                        initial={prefersReducedMotion ? false : { scaleY: 0 }}
                        animate={{ scaleY: 1 }}
                        transition={{
                          duration: prefersReducedMotion ? 0 : 0.3,
                          ease: easing,
                        }}
                        className="absolute bottom-5 left-4 top-5 z-20 w-[2px] origin-center rounded-full bg-brand-primary shadow-[0_0_10px_rgba(235,196,93,0.28)]"
                      />
                    ) : null}

                    <h3 className="relative z-10 m-0">
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleQuestion(index)}
                        className="group relative z-10 flex min-h-[64px] w-full items-center justify-between gap-3 px-3.5 py-4 text-left text-[clamp(0.875rem,4vw,1rem)] font-semibold leading-[1.5] text-foreground outline-none transition-colors duration-200 hover:text-brand-primary focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-brand-primary sm:min-h-[68px] sm:gap-4 sm:px-5 sm:text-[15px] lg:text-[16px]"
                      >
                        <span className="min-w-0">{item.question}</span>

                        <span
                          aria-hidden="true"
                          className={
                            "relative isolate inline-flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-full border transition-colors duration-200 " +
                            (isOpen
                              ? "border-brand-primary/45 bg-brand-primary/10 text-brand-primary shadow-[0_0_14px_rgba(235,196,93,0.12)]"
                              : "border-border/75 bg-background/65 text-muted group-hover:border-brand-primary/35 group-hover:text-brand-primary")
                          }
                        >
                          {isOpen ? (
                            <motion.span
                              initial={{ opacity: 0, scale: 0.82 }}
                              animate={{ opacity: 0.3, scale: 1 }}
                              transition={{
                                duration: prefersReducedMotion ? 0 : 0.3,
                                ease: easing,
                              }}
                              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(235,196,93,0.72)_0%,rgba(195,154,67,0.38)_40%,rgba(195,154,67,0.10)_70%,transparent_72%)]"
                            />
                          ) : null}
                          <motion.span
                            animate={{ rotate: isOpen ? 45 : 0 }}
                            transition={{
                              duration: prefersReducedMotion ? 0 : 0.24,
                              ease: easing,
                            }}
                            className="relative z-10 inline-flex items-center justify-center"
                          >
                            <Plus size={16} strokeWidth={1.7} />
                          </motion.span>
                        </span>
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
                        y: isOpen ? 0 : -4,
                      }}
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : {
                              height: { duration: 0.36, ease: easing },
                              opacity: {
                                duration: isOpen ? 0.25 : 0.15,
                                ease: easing,
                              },
                              y: { duration: 0.25, ease: easing },
                            }
                      }
                      className="relative z-10 overflow-hidden"
                    >
                      <div className="mx-3 mb-3 rounded-[6px] border border-border/60 bg-background/75 px-3.5 py-3.5 sm:mx-4 sm:mb-4 sm:px-5 sm:py-[18px]">
                        <p className="max-w-[62ch] text-[clamp(0.8125rem,3.5vw,0.875rem)] leading-[1.8] text-muted sm:text-[14px]">
                          {item.answer}
                        </p>
                      </div>
                    </motion.div>
                  </motion.div>
                );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}
