import { Check, ChevronRight } from "lucide-react";
import { motion } from "motion/react";
import { accentStyles } from "./project-examples.data";
import { FolderPreview } from "./folder-preview";

/* ── Card icons (per index) ──────────────────────────────── */

function CardIcon({ index }) {
  if (index === 0) {
    return (
      <svg className="size-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10" /><path d="M2 12h20" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    );
  }
  if (index === 1) {
    return (
      <svg className="size-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" />
      </svg>
    );
  }
  return (
    <svg className="size-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" />
    </svg>
  );
}

/* ── Card motion variant ─────────────────────────────────── */

const cardIn = {
  hidden: { opacity: 0, y: 14 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
      delay: 0.1 + i * 0.08,
    },
  }),
};

/* ── Component ───────────────────────────────────────────── */

export function ExampleCard({ example, index, isActive, onSelect, prefersReduced }) {
  const colors = accentStyles[example.accent];

  return (
    <motion.article
      custom={index}
      variants={cardIn}
      initial={prefersReduced ? "visible" : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      onClick={onSelect}
      className={`group relative flex min-h-[260px] cursor-pointer flex-col rounded-lg border p-5 sm:p-6 transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isActive
          ? "border-brand-primary/25 bg-brand-primary/[0.03] dark:border-brand-primary/20 dark:bg-brand-primary/[0.05]"
          : "border-border/60 bg-surface-raised hover:border-border/80 dark:border-border/40 dark:bg-surface-raised/80 dark:hover:border-border/60"
      }`}
      role="button"
      aria-pressed={isActive}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect();
        }
      }}
    >
      {/* Header */}
      <div className="mb-4 flex items-center gap-3">
        <div
          className={`flex size-9 items-center justify-center rounded-lg transition-colors duration-250 ${
            isActive
              ? `${colors.iconBg} ${colors.iconText}`
              : "bg-surface dark:bg-surface text-muted"
          }`}
        >
          <CardIcon index={index} />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[14px] font-semibold text-foreground">
            {example.label}
          </p>
          <p className="text-[12px] text-muted/70 dark:text-muted/80">
            {example.type}
          </p>
        </div>
        {isActive && (
          <ChevronRight
            size={14}
            className="shrink-0 text-brand-primary"
            aria-hidden="true"
          />
        )}
      </div>

      {/* Stack tags */}
      <div className="mb-3 flex flex-wrap items-center gap-1.5">
        <span className={`inline-flex items-center rounded px-2 py-0.5 text-[11px] font-medium ${colors.tagBg} ${colors.tagText}`}>
          {example.language}
        </span>
        <span className={`inline-flex items-center rounded px-2 py-0.5 text-[11px] font-medium ${colors.tagBg} ${colors.tagText}`}>
          {example.styling}
        </span>
      </div>

      {/* Divider */}
      <div className="mb-3 h-px bg-border/40 dark:bg-border/30" />

      {/* Capabilities header */}
      <div className="mb-2 flex items-center justify-between">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-muted/60 dark:text-muted/70">
          Capabilities
        </span>
        <span className={`text-[11px] font-semibold ${colors.tagText}`}>
          {example.capabilities.length}
        </span>
      </div>

      {/* Capabilities list */}
      <div className="flex flex-col gap-1">
        {example.capabilities.map((cap) => (
          <div
            key={cap}
            className="flex items-center gap-2 text-[13px] text-foreground/70 dark:text-foreground/60"
          >
            <Check
              size={12}
              className={`shrink-0 ${
                isActive
                  ? colors.check
                  : "text-muted/40 dark:text-muted/50"
              }`}
              strokeWidth={2.5}
              aria-hidden="true"
            />
            {cap}
          </div>
        ))}
      </div>

      {/* Spacer pushes folder preview to bottom */}
      <div className="flex-1" />

      {/* Folder preview — visible on hover (faded), full on active */}
      <div
        className={`overflow-hidden transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isActive
            ? "mt-4 max-h-[260px] opacity-100"
            : "mt-4 max-h-[260px] opacity-0 group-hover:opacity-50"
        }`}
      >
        <FolderPreview folder={example.folder} />
      </div>
    </motion.article>
  );
}
