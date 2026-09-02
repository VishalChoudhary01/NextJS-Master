"use client";

import { useState, useEffect } from "react";
import { motion } from "motion/react";

/* ── NPM Icon ────────────────────────────────────────────── */

function NpmIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M1.763 0C.786 0 0 .786 0 1.763v20.474C0 23.214.786 24 1.763 24h20.474c.977 0 1.763-.786 1.763-1.763V1.763C24 .786 23.214 0 22.237 0zM5.13 5.323l8.06 13.936h-3.304l-4.756-8.17v8.17H3.833V5.323h1.298zm12.868 0v3.304h-3.304v3.305h3.304v3.304h-4.957V5.323h4.957z" />
    </svg>
  );
}

/* ── NPM stats card — fetches version + downloads ────────── */

export function FooterNpmStats({ prefersReduced }) {
  const [stats, setStats] = useState({ version: null, downloads: null, author: null });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/npm-stats")
      .then((r) => r.json())
      .then((data) => {
        setStats({
          version: data.registry?.latestVersion || null,
          downloads: data.downloads || null,
          author: data.registry?.author || null,
        });
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="inline-flex items-center gap-2 rounded-lg border border-border/30 bg-surface/40 px-4 py-2.5">
        <div className="size-1.5 animate-pulse rounded-full bg-muted/30" />
        <div className="h-3 w-16 animate-pulse rounded bg-muted/20" />
      </div>
    );
  }

  if (!stats.version && !stats.downloads) return null;

  return (
    <motion.div
      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 6 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="flex items-center gap-3"
    >
      {/* Stats card */}
      <div className="inline-flex items-center gap-3 rounded-lg border border-border/30 bg-surface/40 px-4 py-2.5 backdrop-blur-sm">
        {/* Live indicator */}
        <span className="relative flex size-2">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand-verified/40" />
          <span className="relative inline-flex size-2 rounded-full bg-brand-verified/70" />
        </span>

        {/* Version — mobile only */}
        {stats.version && (
          <div className="flex items-center gap-1.5 sm:hidden">
            <span className="text-[11px] font-medium text-muted/50">v</span>
            <span className="text-[12px] font-semibold tabular-nums text-foreground/80">
              {stats.version}
            </span>
          </div>
        )}

        {/* Divider dot — mobile only */}
        {stats.version && stats.downloads && (
          <span className="size-0.5 rounded-full bg-muted/30 sm:hidden" />
        )}

        {/* Downloads */}
        {stats.downloads && (
          <div className="flex items-center gap-1.5">
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
            className="text-muted/40"
            aria-hidden="true"
          >
            <path
              d="M6 1v7m0 0l2.5-2.5M6 8L3.5 5.5M2 10h8"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="text-[12px] font-medium tabular-nums text-muted/60">
            {stats.downloads.toLocaleString("en-US")}
          </span>
          <span className="text-[10px] text-muted/40">/week</span>
        </div>
        )}
      </div>

      {/* npm link button */}
      <a
        href="https://www.npmjs.com/package/nextjs-master-setup"
        target="_blank"
        rel="noopener noreferrer"
        className="group inline-flex items-center gap-1.5 rounded-lg border border-border/40 bg-surface/40 px-3 py-2.5 text-[11px] font-medium text-muted/60 transition-all duration-200 hover:border-border/60 hover:bg-surface/60 hover:text-foreground/80"
      >
        <NpmIcon className="size-3.5 text-[#CB3837]/70 group-hover:text-[#CB3837]" />
        npm
      </a>
    </motion.div>
  );
}
