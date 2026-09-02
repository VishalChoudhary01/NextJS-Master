import { motion } from "motion/react";

/* -- Card motion variant ----------------------------------- */

const cardIn = {
  hidden: { opacity: 0, y: 10 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1],
      delay: 0.1 + i * 0.06,
    },
  }),
};

/* -- Component --------------------------------------------- */

export function ReliabilityPoint({ point, index, prefersReduced }) {
  const Icon = point.icon;

  return (
    <motion.article
      custom={index}
      variants={cardIn}
      initial={prefersReduced ? "visible" : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="rounded-lg border border-border/60 bg-surface-raised/50 p-5 sm:p-6"
    >
      <div
        className={`mb-4 flex size-10 items-center justify-center rounded-lg ${
          point.color === "brand-primary"
            ? "bg-brand-primary/10 text-brand-primary"
            : point.color === "brand-decision"
              ? "bg-brand-decision/10 text-brand-decision"
              : "bg-brand-verified/10 text-brand-verified"
        }`}
      >
        <Icon size={20} strokeWidth={1.8} />
      </div>
      <h3 className="mb-2 text-[15px] font-semibold text-foreground">
        {point.title}
      </h3>
      <p className="text-[13px] leading-relaxed text-muted sm:text-[14px]">
        {point.description}
      </p>
    </motion.article>
  );
}
