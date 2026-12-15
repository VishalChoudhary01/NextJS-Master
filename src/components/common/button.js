"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";

const MotionLink = motion.create(Link);
const allowedVariants = new Set(["solid", "outline"]);
const allowedSizes = new Set(["sm", "md", "lg"]);
const ease = [0.22, 1, 0.36, 1];

function ButtonIcon({ children, placement, variant }) {
  if (!children) return null;

  return (
    <motion.span
      aria-hidden="true"
      className={[
        "relative z-10 inline-flex shrink-0 items-center justify-center",
        variant === "solid" ? "text-[color:var(--button-solid-foreground)]" : "",
      ].filter(Boolean).join(" ")}
      variants={{
        rest: { x: 0 },
        hover: { x: placement === "trailing" ? 3 : -1 },
        focus: { x: placement === "trailing" ? 3 : -1 },
        tap: { x: 0 },
      }}
      transition={{ duration: 0.2, ease }}
    >
      {children}
    </motion.span>
  );
}

function ButtonContent({ children, leadingIcon, trailingIcon, loading, variant }) {
  return (
    <>
      <motion.span
        aria-hidden="true"
        className={
          "pointer-events-none absolute inset-0 z-0 " +
          (variant === "solid"
            ? "bg-[linear-gradient(108deg,transparent_20%,rgba(255,255,255,0.10)_38%,rgba(255,255,255,0.52)_50%,rgba(255,255,255,0.08)_62%,transparent_80%)]"
            : "bg-[linear-gradient(108deg,transparent_20%,var(--color-button-outline-wash)_50%,transparent_80%)]")
        }
        variants={{
          rest: { x: "-135%" },
          hover: { x: "135%" },
          focus: { x: "135%" },
          tap: { x: "-135%" },
        }}
        transition={{ duration: 0.68, ease }}
      />

      {variant === "outline" ? (
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 z-[1] size-full"
        >
          <motion.rect
            x="0.75"
            y="0.75"
            width="98.5"
            height="98.5"
            rx="3"
            fill="none"
            stroke="var(--color-brand-primary)"
            strokeWidth="1.5"
            pathLength="1"
            strokeDasharray="1"
            variants={{
              rest: { pathLength: 0, opacity: 0 },
              hover: { pathLength: 1, opacity: 1 },
              focus: { pathLength: 1, opacity: 1 },
              tap: { pathLength: 0, opacity: 0 },
            }}
            transition={{ duration: 0.52, ease }}
          />
        </svg>
      ) : null}

      {loading ? (
        <motion.span
          aria-hidden="true"
          className="relative z-10 size-[13px] shrink-0 rounded-full border-[1.5px] border-current border-r-transparent"
          animate={reduced ? undefined : { rotate: 360 }}
          transition={reduced ? undefined : { duration: 0.8, repeat: Infinity, ease: "linear" }}
        />
      ) : (
        <ButtonIcon placement="leading" variant={variant}>{leadingIcon}</ButtonIcon>
      )}

      <span
        className={[
          "relative z-10 inline-flex items-center",
          variant === "solid"
            ? "text-[color:var(--button-solid-foreground)]"
            : "text-foreground",
        ].join(" ")}
      >
        {children}
      </span>

      {!loading ? (
        <ButtonIcon placement="trailing" variant={variant}>{trailingIcon}</ButtonIcon>
      ) : null}
    </>
  );
}

export function Button({
  children,
  href,
  variant = "solid",
  size = "md",
  className = "",
  type = "button",
  leadingIcon,
  trailingIcon,
  fullWidth = false,
  disabled = false,
  loading = false,
  onClick,
  target,
  rel,
  ...rest
}) {
  const prefersReducedMotion = useReducedMotion();
  const safeVariant = allowedVariants.has(variant) ? variant : "solid";
  const safeSize = allowedSizes.has(size) ? size : "md";
  const inactive = disabled || loading;

  const sizeClasses = {
    sm: "min-h-10 gap-2 px-3.5 text-xs",
    md: "min-h-11 gap-2.5 px-[18px] text-[13px]",
    lg: "min-h-12 gap-3 px-[22px] text-sm",
  };

  const variantClasses = {
    solid:
      "border-button-solid-border bg-gradient-to-br from-button-solid-from via-button-solid-via to-button-solid-to text-[color:var(--button-solid-foreground)] shadow-[inset_0_1px_0_rgba(255,255,255,0.24),0_2px_5px_rgba(20,19,15,0.12)] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.32),0_7px_20px_var(--button-solid-shadow)]",
    outline:
      "border-button-outline-border bg-button-outline-background text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] hover:border-brand-primary hover:shadow-[0_4px_16px_var(--button-outline-shadow)]",
  };

  const buttonClassName = [
    "relative isolate inline-flex items-center justify-center overflow-hidden whitespace-nowrap rounded-[4px] border font-semibold leading-none tracking-[-0.012em] no-underline outline-none",
    "transition-[border-color,background-color,box-shadow,color] duration-200",
    "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    "disabled:pointer-events-none disabled:opacity-55",
    sizeClasses[safeSize],
    variantClasses[safeVariant],
    fullWidth ? "w-full" : "w-fit",
    inactive ? "pointer-events-none cursor-not-allowed opacity-55" : "cursor-pointer",
    className,
  ].filter(Boolean).join(" ");

  const motionProps = {
    initial: "rest",
    variants: {
      rest: { y: 0, scale: 1 },
      hover: { y: -1, scale: 1 },
      focus: { y: 0, scale: 1 },
      tap: { y: 0, scale: 0.985 },
    },
    whileHover: inactive || prefersReducedMotion ? undefined : "hover",
    whileFocus: inactive || prefersReducedMotion ? undefined : "focus",
    whileTap: inactive || prefersReducedMotion ? undefined : "tap",
    transition: { duration: 0.18, ease },
  };

  const content = (
    <ButtonContent
      leadingIcon={leadingIcon}
      trailingIcon={trailingIcon}
      loading={loading}
      variant={safeVariant}
    >
      {children}
    </ButtonContent>
  );

  if (href) {
    function handleLinkClick(event) {
      if (inactive) {
        event.preventDefault();
        return;
      }
      onClick?.(event);
    }

    return (
      <MotionLink
        href={href}
        className={buttonClassName}
        target={target}
        rel={target === "_blank" ? rel || "noopener noreferrer" : rel}
        onClick={handleLinkClick}
        data-variant={safeVariant}
        data-size={safeSize}
        {...motionProps}
        {...rest}
        aria-disabled={inactive || undefined}
        aria-busy={loading || undefined}
        tabIndex={inactive ? -1 : rest.tabIndex}
      >
        {content}
      </MotionLink>
    );
  }

  return (
    <motion.button
      type={type}
      className={buttonClassName}
      disabled={inactive}
      aria-busy={loading || undefined}
      data-variant={safeVariant}
      data-size={safeSize}
      onClick={onClick}
      {...motionProps}
      {...rest}
    >
      {content}
    </motion.button>
  );
}
