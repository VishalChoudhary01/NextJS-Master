"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Package, Download } from "lucide-react";
import { Container } from "@/components/common/container";

export function NpmActivitySection() {
  const prefersReducedMotion = useReducedMotion();
  const [periods, setPeriods] = useState({ lastDay: null, lastWeek: null, lastMonth: null });
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let cancelled = false;

    async function loadStats() {
      try {
        const response = await fetch("/api/npm-stats", { method: "GET", cache: "no-store" });
        if (!response.ok) throw new Error("npm stats unavailable");
        const data = await response.json();
        if (cancelled) return;
        const next = data?.downloadPeriods;
        if (!next) throw new Error("npm download periods unavailable");

        setPeriods({
          lastDay: typeof next.lastDay?.downloads === "number" ? next.lastDay.downloads : null,
          lastWeek: typeof next.lastWeek?.downloads === "number" ? next.lastWeek.downloads : null,
          lastMonth: typeof next.lastMonth?.downloads === "number" ? next.lastMonth.downloads : null,
        });
        setStatus("ready");
      } catch {
        if (!cancelled) setStatus("unavailable");
      }
    }

    loadStats();
    return () => { cancelled = true; };
  }, []);

  const stats = [
    { key: "lastDay", label: "Last 24 hours" },
    { key: "lastWeek", label: "Last 7 days" },
    { key: "lastMonth", label: "Last 30 days" },
  ].filter((item) => periods[item.key] !== null);

  return (
    <section aria-label="npm package activity" className="border-y border-border/70 bg-surface py-4 sm:py-5">
      <Container>
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 5 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3 }}
          className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-center gap-2 text-[11px] font-medium text-foreground">
            <Package size={14} className="text-brand-primary" aria-hidden="true" />
            <span>nextjs-master-setup</span>
            <span className="text-muted">·</span>
            <span className="text-muted">npm activity</span>
          </div>
          {stats.length ? (
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {stats.map((stat) => (
                <div key={stat.key} className="flex items-baseline gap-2">
                  <span className="font-mono text-[12px] font-medium tabular-nums text-foreground">
                    {new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(periods[stat.key])}
                  </span>
                  <span className="text-[10px] text-muted">{stat.label}</span>
                </div>
              ))}
              <a href="https://www.npmjs.com/package/nextjs-master-setup" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[10px] font-medium text-brand-primary hover:underline">
                Package <Download size={11} aria-hidden="true" />
              </a>
            </div>
          ) : (
            <p className="text-[10px] text-muted" role="status">
              {status === "loading" ? "Loading npm activity…" : "Live npm activity is temporarily unavailable."}
            </p>
          )}
        </motion.div>
      </Container>
    </section>
  );
}
