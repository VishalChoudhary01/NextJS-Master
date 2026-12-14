"use client";

const foundationPrompts = [
  { question: "Project name", answer: "my-next-app" },
  { question: "What are you building?", answer: "Landing Page" },
  { question: "Language", answer: "TypeScript" },
  { question: "Package manager", answer: "npm" },
  { question: "Styling", answer: "Tailwind CSS v4" },
  { question: "Code quality", answer: "ESLint" },
];

const optionalPrompts = [
  { question: "Use React Compiler?", answer: "Yes" },
  { question: "Add Motion?", answer: "Yes" },
  { question: "Add Lenis smooth scrolling?", answer: "Yes" },
  { question: "Add dark / light / system theme?", answer: "Yes" },
  { question: "Add Redux Toolkit?", answer: "No" },
  { question: "Add Zustand state management?", answer: "No" },
  { question: "Add TanStack React Query?", answer: "No" },
  { question: "Add React Hook Form?", answer: "No" },
  { question: "Add Zod validation?", answer: "No" },
  { question: "Add React Icons?", answer: "Yes" },
  { question: "Add Lucide Icons?", answer: "No" },
  { question: "Add shadcn/ui?", answer: "No" },
  { question: "Add clsx?", answer: "No" },
  { question: "Add tailwind-merge?", answer: "Yes" },
  { question: "Generate a Navbar?", answer: "Yes" },
  { question: "Landing sections", answer: "Hero, Features, CTA" },
];

function PromptLine({ question, answer }) {
  return (
    <div className="grid min-w-0 grid-cols-[10px_minmax(0,1fr)] gap-x-2 font-mono text-[10px] leading-[1.85] sm:text-[11px] xl:text-[12px]">
      <span aria-hidden="true" className="text-[#D8B65C]">?</span>
      <p className="min-w-0 break-words">
        <span className="text-[#B6B1A4]">{question}</span>
        <span className="mx-2 text-[#77736A]">›</span>
        <span className="text-[#F2F0E9]">{answer}</span>
      </p>
    </div>
  );
}

export function GeneratorPreview() {
  return (
    <div className="relative w-full min-w-0">
      <div
        id="hero-terminal"
        role="region"
        aria-label="Example NextJS Master CLI transcript"
        className="hero-terminal"
      >
        <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-[#1C1B17] px-4 py-3 sm:px-5">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex shrink-0 items-center gap-[5px]" aria-hidden="true">
              <i className="size-2 rounded-full bg-[#9E6257]" />
              <i className="size-2 rounded-full bg-[#B18A43]" />
              <i className="size-2 rounded-full bg-[#63866A]" />
            </span>
            <span className="truncate font-mono text-[11px] font-medium text-[#F2F0E9] sm:text-[12px]">
              nextjs-master-setup
            </span>
          </div>
          <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.1em] text-[#B6B1A4]">
            Example session · v0.4.2
          </span>
        </div>

        <div className="bg-[#14130F] px-4 py-5 sm:px-6 sm:py-6">
          <div className="flex min-w-0 items-center gap-2 font-mono text-[11px] leading-relaxed sm:text-[12px]">
            <span className="shrink-0 text-[#EBC45D]">$</span>
            <code className="min-w-0 break-all text-[#F2F0E9]">
              npx nextjs-master-setup@latest
            </code>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
            <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#B6B1A4]">
              Configuration prompts
            </span>
            <span className="font-mono text-[9px] text-[#8F8B82]">
              Sample: Landing Page
            </span>
          </div>

          <div className="mt-4 space-y-1">
            {foundationPrompts.map((prompt) => (
              <PromptLine key={prompt.question} {...prompt} />
            ))}
          </div>

          <details className="mt-5 border-t border-white/10 pt-3">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-mono text-[10px] text-[#D8B65C] transition-colors hover:text-[#F2F0E9] sm:text-[11px]">
              <span>Show the rest of the wizard prompts</span>
              <span aria-hidden="true" className="text-[16px] leading-none">+</span>
            </summary>

            <div className="mt-4 space-y-1">
              {optionalPrompts.map((prompt) => (
                <PromptLine key={prompt.question} {...prompt} />
              ))}
            </div>
          </details>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#1C1B17] px-4 py-3 sm:px-5">
          <span className="font-mono text-[9px] leading-relaxed text-[#8F8B82]">
            Illustrative transcript · no commands run in the browser
          </span>
          <span className="font-mono text-[9px] text-[#B6B1A4]">
            Actual setup runs in your terminal
          </span>
        </div>
      </div>
    </div>
  );
}
