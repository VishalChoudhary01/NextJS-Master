export function BrandGradientText({ children, className = "" }) {
  return (
    <span
      className={
        "bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to bg-clip-text text-transparent " +
        className
      }
    >
      {children}
    </span>
  );
}
