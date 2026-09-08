"use client";

import { useEffect, useMemo, useState } from "react";
import {
    motion,
    useReducedMotion,
} from "motion/react";

import { Container } from "@/components/common/container";
import { AnimatedNumber } from "@/components/common/animated-number";

/* ─────────────────────────────────────────────────────────────
 * Motion
 * Matches the site's existing section language:
 * restrained entrance, long easing, no decorative animation overload.
 * ─────────────────────────────────────────────────────────── */

const stagger = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.06,
            delayChildren: 0.05,
        },
    },
};

const fadeUp = {
    hidden: {
        opacity: 0,
        y: 12,
    },

    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.5,
            ease: [0.22, 1, 0.36, 1],
        },
    },
};

const eyebrowIn = {
    hidden: {
        opacity: 0,
        x: -12,
    },

    visible: {
        opacity: 1,
        x: 0,
        transition: {
            duration: 0.45,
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
            duration: 0.5,
            ease: [0.22, 1, 0.36, 1],
            delay: 0.1,
        },
    },
};

/* Slow editorial rail.
 * Deliberately slower than a conventional marquee.
 */
const RAIL_DURATION = 24;

const STATS = [
    {
        key: "lastDay",
        label: "last day",
        eyebrow: "01",
    },
    {
        key: "lastWeek",
        label: "last 7 days",
        eyebrow: "02",
    },
    {
        key: "lastMonth",
        label: "last 30 days",
        eyebrow: "03",
    },
];

function StatState({ stat, value }) {
    return (
        <div
            className="
        flex
        min-w-[220px]
        shrink-0
        items-baseline
        gap-3
        border-r
        border-border/35
        pr-12

        sm:min-w-[280px]
        sm:pr-16

        md:min-w-[330px]
        md:pr-20

        lg:min-w-[380px]
        lg:pr-24
      "
            aria-label={
                value != null
                    ? `${value.toLocaleString("en-US")} downloads ${stat.label}`
                    : `${stat.label} downloads`
            }
        >
            <span
                className="
          shrink-0
          font-mono
          text-[10px]
          font-medium
          tabular-nums
          text-muted/35
        "
                aria-hidden="true"
            >
                {stat.eyebrow}
            </span>

            <AnimatedNumber
                value={value}
                className="
          text-[2.4rem]
          font-semibold
          leading-none
          tracking-[-0.045em]
          text-foreground/85
          tabular-nums

          sm:text-[2.9rem]

          md:text-[3.2rem]

          lg:text-[3.45rem]
        "
            />

            <span
                className="
          max-w-[90px]
          text-[11px]
          font-medium
          leading-[1.15]
          text-muted

          sm:max-w-none
          sm:text-[12px]
        "
            >
                downloads
                <br />
                <span className="text-muted/55">
                    {stat.label}
                </span>
            </span>
        </div>
    );
}

export function NpmActivitySection() {
    const prefersReduced = useReducedMotion();

    const [downloadPeriods, setDownloadPeriods] =
        useState({
            lastDay: null,
            lastWeek: null,
            lastMonth: null,
        });

    useEffect(() => {
        let cancelled = false;

        async function loadStats() {
            try {
                const response = await fetch(
                    "/api/npm-stats",
                    {
                        method: "GET",
                        cache: "no-store",
                    }
                );

                if (!response.ok) {
                    return;
                }

                const data = await response.json();

                if (cancelled || !data?.ok) {
                    return;
                }

                const periods =
                    data?.downloadPeriods;

                if (!periods) {
                    return;
                }

                setDownloadPeriods({
                    lastDay:
                        typeof periods.lastDay?.downloads ===
                            "number"
                            ? periods.lastDay.downloads
                            : null,

                    lastWeek:
                        typeof periods.lastWeek?.downloads ===
                            "number"
                            ? periods.lastWeek.downloads
                            : null,

                    lastMonth:
                        typeof periods.lastMonth?.downloads ===
                            "number"
                            ? periods.lastMonth.downloads
                            : null,
                });
            } catch (error) {
                console.error(
                    "[NpmActivitySection] Failed to load npm stats:",
                    error
                );
            }
        }

        loadStats();

        return () => {
            cancelled = true;
        };
    }, []);

    const states = useMemo(() => {
        const firstSet = STATS.map((stat) => ({
            ...stat,
            value: downloadPeriods[stat.key],
        }));

        return [...firstSet, ...firstSet];
    }, [downloadPeriods]);

    return (
        <section
            aria-labelledby="npm-activity-heading"
            className="
        relative
        overflow-hidden
        bg-background
        py-10

        sm:py-12

        md:py-14

        lg:py-16
      "
        >
            <Container>
                <motion.div
                    variants={stagger}
                    initial={
                        prefersReduced
                            ? "visible"
                            : "hidden"
                    }
                    whileInView="visible"
                    viewport={{
                        once: true,
                        amount: 0.2,
                    }}
                >
                    {/* ── Section marker ────────────────────────────── */}

                    <motion.div
                        variants={eyebrowIn}
                        className="
              mb-7
              flex
              items-center
              justify-center
              gap-3

              sm:mb-8
            "
                    >
                        <motion.span
                            variants={lineGrow}
                            className="
                block
                h-px
                w-6
                origin-left
                bg-muted/40
              "
                        />

                        <span
                            id="npm-activity-heading"
                            className="
                text-[10px]
                font-bold
                uppercase
                tracking-[0.25em]
                text-muted/60

                sm:text-[11px]
              "
                        >
                            npm activity
                        </span>

                        <motion.span
                            variants={lineGrow}
                            className="
                block
                h-px
                w-6
                origin-right
                bg-muted/40
              "
                        />
                    </motion.div>

                    {/* ── Rail viewport ─────────────────────────────── */}

                    <motion.div
                        variants={fadeUp}
                        className="
              relative
              -mx-[max(1rem,calc((100vw-1180px)/2))]
              overflow-hidden

              sm:-mx-[max(1.5rem,calc((100vw-1180px)/2))]
            "
                    >
                        {/* Edge fades */}

                        <div
                            className="
                pointer-events-none
                absolute
                inset-y-0
                left-0
                z-20
                w-16
                bg-gradient-to-r
                from-background
                to-transparent

                sm:w-24
              "
                            aria-hidden="true"
                        />

                        <div
                            className="
                pointer-events-none
                absolute
                inset-y-0
                right-0
                z-20
                w-16
                bg-gradient-to-l
                from-background
                to-transparent

                sm:w-24
              "
                            aria-hidden="true"
                        />

                        <div
                            className="
                border-y
                border-border/25
                py-5

                sm:py-6
              "
                        >
                            <motion.div
                                className="flex w-max"
                                animate={
                                    prefersReduced
                                        ? undefined
                                        : {
                                            x: ["0%", "-50%"],
                                        }
                                }
                                transition={
                                    prefersReduced
                                        ? undefined
                                        : {
                                            duration:
                                                RAIL_DURATION,
                                            ease: "linear",
                                            repeat: Infinity,
                                        }
                                }
                            >
                                {[0, 1].map((copy) => (
                                    <div
                                        key={copy}
                                        aria-hidden={
                                            copy === 1
                                        }
                                        className="
                      flex
                      shrink-0
                      items-center
                      gap-10
                      px-8

                      sm:gap-14
                      sm:px-12

                      md:gap-16
                    "
                                    >
                                        {STATS.map((stat) => (
                                            <StatState
                                                key={`${stat.key}-${copy}`}
                                                stat={stat}
                                                value={
                                                    downloadPeriods[
                                                    stat.key
                                                    ]
                                                }
                                            />
                                        ))}
                                    </div>
                                ))}
                            </motion.div>
                        </div>
                    </motion.div>

                    {/* ── Source note ───────────────────────────────── */}

                    <motion.div
                        variants={fadeUp}
                        className="
              mt-5
              flex
              items-center
              justify-center
              gap-2
              text-[10px]
              text-muted/40

              sm:mt-6
            "
                    >
                        <span
                            className="
                inline-block
                size-1
                rounded-full
                bg-brand-verified/50
              "
                            aria-hidden="true"
                        />

                        <span>
                            Live usage from npm
                        </span>
                    </motion.div>
                </motion.div>
            </Container>
        </section>
    );
}