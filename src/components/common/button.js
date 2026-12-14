"use client";

import Link from "next/link";

const allowedVariants = new Set(["solid", "outline"]);
const allowedSizes = new Set(["sm", "md", "lg"]);

function IconSlot({ children, placement }) {
  if (!children) return null;

  return (
    <span className={"ui-button__icon ui-button__icon--" + placement} aria-hidden="true">
      {children}
    </span>
  );
}

function ButtonContent({ children, leadingIcon, trailingIcon, loading }) {
  return (
    <>
      <span className="ui-button__sheen" aria-hidden="true" />
      <span className="ui-button__particles" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>

      {loading ? (
        <span className="ui-button__spinner" aria-hidden="true" />
      ) : (
        <IconSlot placement="leading">{leadingIcon}</IconSlot>
      )}

      <span className="ui-button__label">{children}</span>

      {!loading ? <IconSlot placement="trailing">{trailingIcon}</IconSlot> : null}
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
  const safeVariant = allowedVariants.has(variant) ? variant : "solid";
  const safeSize = allowedSizes.has(size) ? size : "md";
  const inactive = disabled || loading;
  const buttonClassName = [
    "ui-button",
    "ui-button--" + safeVariant,
    "ui-button--" + safeSize,
    fullWidth ? "ui-button--full" : "",
    inactive ? "ui-button--inactive" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <ButtonContent
      leadingIcon={leadingIcon}
      trailingIcon={trailingIcon}
      loading={loading}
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
      <Link
        href={href}
        className={buttonClassName}
        target={target}
        rel={target === "_blank" ? rel || "noopener noreferrer" : rel}
        onClick={handleLinkClick}
        data-variant={safeVariant}
        data-size={safeSize}
        {...rest}
        aria-disabled={inactive || undefined}
        aria-busy={loading || undefined}
        tabIndex={inactive ? -1 : rest.tabIndex}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={buttonClassName}
      disabled={inactive}
      aria-busy={loading || undefined}
      data-variant={safeVariant}
      data-size={safeSize}
      onClick={onClick}
      {...rest}
    >
      {content}
    </button>
  );
}
