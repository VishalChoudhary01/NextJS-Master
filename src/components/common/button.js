export function Button({ children, className = "", ...props }) {
  return (
    <button
      className={
        "inline-flex items-center justify-center rounded border border-border bg-primary px-4 py-2 text-sm font-medium text-primary-foreground " +
        className
      }
      {...props}
    >
      {children}
    </button>
  );
}
