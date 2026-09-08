

import {
  useCallback,
  useEffect,
  useState,
} from "react";

import { motion } from "motion/react";

import {
  ArrowRight,
  Check,
  Copy,
} from "lucide-react";

import { AnimatedNumber } from "@/components/common/animated-number";

/* ─────────────────────────────────────────────────────────────
 * Motion
 * ─────────────────────────────────────────────────────────── */

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 8,
  },

  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const eyebrowIn = {
  hidden: {
    opacity: 0,
    x: -8,
  },

  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.4,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const lineGrow = {
  hidden: {
    scaleX: 0,
  },

  visible: {
    scaleX: 1,
    transition: {
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1],
      delay: 0.05,
    },
  },
};

const wordReveal = {
  hidden: {
    opacity: 0,
    y: 12,
    filter: "blur(4px)",
  },

  visible: (i) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1],
      delay: 0.08 + i * 0.045,
    },
  }),
};

const NPM_COMMAND = "npx nextjs-master-setup@latest";

/* ─────────────────────────────────────────────────────────────
 * Hero content
 *
 * Design goals:
 * - Keep the left column visually tight.
 * - Let the heading use its natural width instead of forcing
 *   unnecessary line breaks.
 * - Make downloads a strong but quiet trust signal.
 * - Keep the npm command compact on desktop and safe on mobile.
 * ─────────────────────────────────────────────────────────── */

export function HeroContent({
  prefersReduced,
  downloadCount,
  npmVersion,
}) {
  const headingText =
    "Build a Next.js project without the setup headache.";

  const [copied, setCopied] = useState(false);

  const [liveDownloadCount, setLiveDownloadCount] =
    useState(
      typeof downloadCount === "number"
        ? downloadCount
        : null
    );

  const [liveNpmVersion, setLiveNpmVersion] =
    useState(npmVersion ?? null);

  /* ── Live npm data ───────────────────────────────────────── */

  useEffect(() => {
    let cancelled = false;

    async function loadNpmStats() {
      try {
        const response = await fetch("/api/npm-stats", {
          method: "GET",
          cache: "no-store",
        });

        if (!response.ok) {
          return;
        }

        const data = await response.json();

        if (cancelled || !data?.ok) {
          return;
        }

        if (
          typeof data.downloads === "number" &&
          data.downloads >= 0
        ) {
          setLiveDownloadCount(data.downloads);
        }

        const latestVersion =
          data?.registry?.latestVersion;

        if (latestVersion) {
          setLiveNpmVersion(latestVersion);
        }
      } catch (error) {
        console.error(
          "[HeroContent] Failed to load npm stats:",
          error
        );
      }
    }

    loadNpmStats();

    return () => {
      cancelled = true;
    };
  }, []);

  /* ── Copy command ────────────────────────────────────────── */

  const handleCopy = useCallback(() => {
    if (!navigator?.clipboard) {
      return;
    }

    navigator.clipboard
      .writeText(NPM_COMMAND)
      .then(() => {
        setCopied(true);

        setTimeout(() => {
          setCopied(false);
        }, 2000);
      })
      .catch((error) => {
        console.error(
          "[HeroContent] Copy failed:",
          error
        );
      });
  }, []);

  const hasDownloads =
    typeof liveDownloadCount === "number" &&
    liveDownloadCount > 0;

  return (
    <div
      className="
        flex
        w-full
        max-w-[650px]
        flex-col
        lg:col-span-7
        lg:justify-self-end
      "
    >
      {/* ── Eyebrow ─────────────────────────────────────────── */}

      <motion.div
        variants={eyebrowIn}
        className="flex items-center gap-3"
      >
        <motion.span
          variants={lineGrow}
          className="block h-px w-8 origin-left bg-brand-primary"
        />

        <span className="text-[10px] font-bold uppercase tracking-[0.23em] text-brand-primary sm:text-[11px]">
          Next.js Project Generator
        </span>
      </motion.div>

      {/* ── Heading ──────────────────────────────────────────── */}

      <h1
        id="hero-heading"
        className="
          mt-7
          max-w-[650px]
          text-[2.3rem]
          font-bold
          leading-[1.07]
          tracking-[-0.037em]
          text-foreground

          sm:mt-8
          sm:text-[2.9rem]

          md:text-[3.25rem]

          lg:mt-7
          lg:text-[3.65rem]

          xl:text-[3.8rem]
        "
        aria-label={headingText}
      >
        {headingText.split(" ").map((word, i) => (
          <motion.span
            key={`${word}-${i}`}
            custom={i}
            variants={wordReveal}
            initial={
              prefersReduced ? "visible" : "hidden"
            }
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.5,
            }}
            className="mr-[0.27em] inline-block"
            style={{
              color:
                word === "without"
                  ? "var(--color-brand-primary)"
                  : undefined,
            }}
          >
            {word === "without" ? (
              <span className="relative">
                {word}

                <span
                  className="
                    absolute
                    -bottom-[2px]
                    left-0
                    h-[2px]
                    w-full
                    rounded-full
                    bg-brand-primary/30
                    sm:-bottom-1
                    sm:h-[3px]
                  "
                />
              </span>
            ) : (
              word
            )}
          </motion.span>
        ))}
      </h1>

      {/* ── Supporting copy ──────────────────────────────────── */}

      <motion.p
        variants={fadeUp}
        className="
          mt-5
          max-w-[560px]
          text-[15px]
          leading-[1.6]
          text-muted

          sm:mt-5.5
          sm:text-base

          lg:text-[16px]
        "
      >
        Choose your project type, styling, and
        capabilities. Generate a ready-to-build
        foundation in minutes.
      </motion.p>

      {/* ── CTA ──────────────────────────────────────────────── */}

      <motion.div
        variants={fadeUp}
        className="
          mt-6
          flex
          flex-col
          items-stretch
          gap-2.5

          sm:mt-6
          sm:flex-row
          sm:items-center
          sm:gap-3
        "
      >
        <a
          href="#get-started"
          className="
            group
            inline-flex
            h-11
            items-center
            justify-center
            gap-2
            whitespace-nowrap
            rounded-[7px]
            bg-brand-primary
            px-5
            text-[13px]
            font-semibold
            text-brand-primary-foreground
            shadow-[0_1px_0_rgba(255,255,255,0.12)_inset]
            transition-all
            duration-200
            hover:brightness-110
            active:scale-[0.985]

            sm:px-6
          "
        >
          Create a project

          <ArrowRight
            size={14}
            className="transition-transform duration-200 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </a>

        <a
          href="https://www.npmjs.com/package/nextjs-master-setup"
          target="_blank"
          rel="noopener noreferrer"
          className="
            inline-flex
            h-11
            items-center
            justify-center
            gap-2
            whitespace-nowrap
            rounded-[7px]
            border
            border-border/80
            bg-surface-raised/70
            px-5
            text-[13px]
            font-medium
            text-foreground
            transition-all
            duration-200
            hover:border-border
            hover:bg-surface
            active:scale-[0.985]

            sm:px-6
          "
        >
          View on npm

          <span
            className="text-[11px] opacity-50"
            aria-hidden="true"
          >
            ↗
          </span>
        </a>
      </motion.div>

      {/* ── Compact trust signal ─────────────────────────────── */}

      <motion.div
        variants={fadeUp}
        className="
          mt-5
          w-fit
          max-w-full

          sm:mt-6
        "
        role="status"
        aria-live="polite"
        aria-atomic="true"
        aria-label={
          liveDownloadCount != null
            ? `Published on npm with ${liveDownloadCount.toLocaleString(
              "en-US"
            )} downloads in the last month`
            : "Published on npm"
        }
      >
        {/* Metadata */}

        <div className="flex items-center gap-2.5 text-[12px] text-muted sm:text-[13px]">
          <span className="inline-flex items-center gap-1.5">
            <span
              className="
                inline-block
                size-1.5
                shrink-0
                rounded-full
                bg-brand-verified
              "
              aria-hidden="true"
            />

            <span>Published on npm</span>
          </span>

          {liveNpmVersion && (
            <>
              <span
                className="text-border/80"
                aria-hidden="true"
              >
                ·
              </span>

              <span
                className="
                  inline-flex
                  items-center
                  rounded
                  border
                  border-border/50
                  bg-surface-raised/50
                  px-1.5
                  py-0.5
                  font-mono
                  text-[10px]
                  font-medium
                  tabular-nums
                  text-foreground/60
                  sm:text-[11px]
                "
              >
                v{liveNpmVersion}
              </span>
            </>
          )}
        </div>

        {/* Large but restrained download proof */}

        {hasDownloads && (
          <div
            className="
              mt-2
              flex
              flex-wrap
              items-baseline
              gap-x-2.5
              gap-y-0.5
            "
          >
            <AnimatedNumber
              value={liveDownloadCount}
              className="
                text-[2.65rem]
                font-semibold
                leading-[0.95]
                tracking-[-0.045em]
                text-foreground/80
                tabular-nums

                sm:text-[2.8rem]

                lg:text-[2.9rem]
              "
            />

            <span
              className="
                text-[12px]
                font-medium
                leading-none
                text-muted

                sm:text-[13px]
              "
            >
              downloads in the last month
            </span>
          </div>
        )}
      </motion.div>

      {/* ── Secondary proof ──────────────────────────────────── */}

      <motion.div
        variants={fadeUp}
        className="
          mt-4
          flex
          flex-col
          items-start
          gap-3.5

          sm:mt-4.5
          sm:gap-3
        "
      >
        {/* How it works */}

        <a
          href="#real-run-title"
          className="
            group
            inline-flex
            items-center
            gap-2
            text-[13px]
            font-medium
            text-muted
            transition-colors
            duration-200
            hover:text-foreground
          "
        >
          <span
            className="
              inline-flex
              size-5
              items-center
              justify-center
              rounded-full
              border
              border-border
              bg-surface-raised
              transition-colors
              duration-200
              group-hover:border-brand-primary/50
              group-hover:text-brand-primary
            "
          >
            <svg
              width="8"
              height="10"
              viewBox="0 0 8 10"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M0.5 0.9C0.5 0.4 1.1 0.1 1.5 0.4L7.5 4.5C7.9 4.8 7.9 5.4 7.5 5.7L1.5 9.8C1.1 10.1 0.5 9.8 0.5 9.3V0.9Z" />
            </svg>
          </span>

          <span>See how it works</span>

          <span
            className="text-border"
            aria-hidden="true"
          >
            ·
          </span>

          <span className="text-muted/60">
            7 min · Chapters
          </span>
        </a>

        {/* Compact npm command */}

        <div
          className="
            inline-flex
            w-fit
            max-w-full
            items-center
            gap-2
            rounded-[6px]
            border
            border-border/50
            bg-surface-raised/50
            px-3
            py-1.5
            font-mono
            text-[11px]
            text-muted/70
          "
        >
          <span
            className="shrink-0 text-foreground/30"
            aria-hidden="true"
          >
            $
          </span>

          <span
            className="
              min-w-0
              max-w-[240px]
              truncate
              select-all
              text-foreground/70

              sm:max-w-[300px]

              lg:max-w-[320px]
            "
            title={NPM_COMMAND}
          >
            {NPM_COMMAND}
          </span>

          <button
            type="button"
            onClick={handleCopy}
            className="
              inline-flex
              size-5
              shrink-0
              items-center
              justify-center
              rounded
              text-muted/40
              transition-colors
              duration-150
              hover:text-foreground
              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-brand-primary
              focus-visible:ring-offset-1
              focus-visible:ring-offset-background
            "
            aria-label={
              copied
                ? "Copied"
                : "Copy command"
            }
          >
            {copied ? (
              <Check
                size={12}
                className="text-brand-verified"
              />
            ) : (
              <Copy size={12} />
            )}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
