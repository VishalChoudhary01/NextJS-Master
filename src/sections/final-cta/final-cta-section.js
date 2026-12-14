"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Check, Copy, ExternalLink } from "lucide-react";
import { Container } from "@/components/common/container";
import { installCommand } from "./final-cta.data";

export function FinalCtaSection({ npmVersion, downloadCount }) {
  const prefersReduced = useReducedMotion();
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(installCommand);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section
      id="get-started"
      aria-labelledby="cta-heading"
      className="brand-dark-section relative isolate scroll-mt-20 overflow-hidden py-16 sm:py-20 lg:py-24"
    >
      <div aria-hidden="true" className="cta-art-layer" />
      <Container className="relative z-10">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="grid items-center gap-9 lg:grid-cols-[minmax(0,1fr)_minmax(360px,0.82fr)] lg:gap-16"
        >
          <div className="max-w-[620px]">
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[#EBC45D]">Ready when you are</p>
            <h2 id="cta-heading" className="mt-4 text-[clamp(2rem,4.3vw,3.75rem)] font-semibold leading-[1.02] tracking-[-0.06em] text-[#F2F0E9]">
              Make the setup yours.
            </h2>
            <p className="mt-5 max-w-[520px] text-[14px] leading-[1.8] text-[#B6B1A4] sm:text-[15px]">
              Choose the stack and structure you need. Generate a focused Next.js foundation and start building on your terms.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="https://www.npmjs.com/package/nextjs-master-setup"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-2 rounded-[4px] bg-[#EBC45D] px-4 py-2 text-[12px] font-semibold text-[#14130F] transition-colors hover:bg-[#F3D47B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EBC45D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#14130F]"
              >
                View npm package
                <ExternalLink size={12} aria-hidden="true" />
              </a>
              <span className="text-[11px] text-[#B6B1A4]">
                {npmVersion ? "Latest published version v" + npmVersion : "Published on npm"}
              </span>
            </div>
            {typeof downloadCount === "number" ? (
              <p className="mt-3 text-[10px] text-[#8F897C]">
                {new Intl.NumberFormat("en-US").format(downloadCount)} last-week downloads reported by npm
              </p>
            ) : null}
          </div>

          <div className="min-w-0">
            <div className="overflow-hidden rounded-[6px] border border-[#49453B] bg-[#1C1B17]">
              <div className="flex items-center gap-2 border-b border-[#49453B] px-4 py-2.5">
                <span className="size-2 rounded-full bg-[#765300]" />
                <span className="font-mono text-[10px] text-[#B6B1A4]">terminal / local machine</span>
              </div>
              <div className="flex min-w-0 items-center gap-3 px-4 py-4 sm:px-5">
                <span className="font-mono text-[12px] text-[#EBC45D]">$</span>
                <code className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap font-mono text-[11px] text-[#F2F0E9] sm:text-[12px]">{installCommand}</code>
                <button
                  type="button"
                  onClick={handleCopy}
                  aria-label={copied ? "Command copied" : "Copy install command"}
                  className="inline-flex size-8 shrink-0 items-center justify-center rounded-[3px] text-[#B6B1A4] transition-colors hover:bg-white/5 hover:text-[#EBC45D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EBC45D]"
                >
                  {copied ? <Check size={14} className="text-[#EBC45D]" /> : <Copy size={14} />}
                </button>
              </div>
            </div>
            <p className="mt-2 min-h-4 text-right text-[10px] text-[#B6B1A4]" aria-live="polite">
              {copied ? "Copied — run this command in your terminal." : "Copy the command and run it locally."}
            </p>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
