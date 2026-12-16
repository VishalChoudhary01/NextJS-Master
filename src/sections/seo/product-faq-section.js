import { Container } from "@/components/common/container";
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

export function ProductFaqSection() {
  return (
    <section
      id="product-faq"
      aria-labelledby="product-faq-heading"
      className="bg-background py-16 sm:py-18 lg:py-22"
    >
      <Container>
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] lg:gap-16">
          <header className="max-w-xl">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.17em] text-brand-primary">
              Product questions
            </p>
            <h2
              id="product-faq-heading"
              className="mt-4 text-section-heading font-semibold leading-[1.08] tracking-[-0.05em] text-foreground"
            >
              Clear answers before you generate.
            </h2>
            <p className="mt-4 max-w-md text-[14px] leading-[1.8] text-muted sm:text-[15px]">
              Learn what the CLI creates, which tools you can select, and how
              it checks the generated Next.js project.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] font-semibold">
              <a
                href={siteConfig.links.npm}
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-primary underline-offset-4 transition-colors hover:underline focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
              >
                View the npm package
              </a>
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted underline-offset-4 transition-colors hover:text-foreground hover:underline focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
              >
                Explore the source
              </a>
            </div>
          </header>

          <div className="min-w-0 border-t border-border/75">
            {questions.map((item, index) => (
              <details
                key={item.question}
                className="group border-b border-border/75 py-4 sm:py-[18px]"
              >
                <summary className="flex cursor-pointer list-none items-start justify-between gap-5 text-left text-[13px] font-semibold leading-[1.5] text-foreground outline-none transition-colors hover:text-brand-primary focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-brand-primary sm:text-[14px] [&::-webkit-details-marker]:hidden">
                  <span className="flex min-w-0 items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="pt-px font-mono text-[10px] font-medium tabular-nums text-brand-primary/75"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{item.question}</span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="shrink-0 font-normal text-[18px] leading-none text-muted transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 max-w-[680px] pl-8 text-[12px] leading-[1.8] text-muted sm:text-[13px]">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
