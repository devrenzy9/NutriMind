export default function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  disabled = false,
  loading = false,
  type = "button",
  ...props
}) {
  const base =
    "inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-200 select-none";

  const variants = {
    primary:
      "bg-brand-primary text-white hover:bg-brand-primary-dark hover:shadow-glow hover:-translate-y-0.5 active:scale-[0.98]",
    secondary:
      "bg-brand-secondary text-white hover:bg-violet-700 hover:shadow-[0_4px_15px_rgba(124,58,237,0.2)] hover:-translate-y-0.5 active:scale-[0.98]",
    "outline-primary":
      "bg-transparent border-2 border-brand-primary text-brand-primary hover:bg-brand-primary-light/40 hover:-translate-y-0.5 active:scale-[0.98]",
    ghost:
      "bg-transparent border border-transparent text-brand-text-secondary hover:bg-brand-soft hover:text-brand-text",
    danger:
      "bg-brand-coral text-white hover:bg-red-600 hover:shadow-[0_4px_15px_rgba(239,68,68,0.2)] hover:-translate-y-0.5 active:scale-[0.98]",
    link:
      "bg-transparent text-brand-primary hover:text-brand-primary-dark hover:underline p-0",
  };

  const sizes = {
    xs: "px-2.5 py-1 text-xs",
    sm: "px-3.5 py-1.5 text-sm",
    md: "px-5 py-2.5 text-sm",
    lg: "px-7 py-3 text-base",
    xl: "px-9 py-3.5 text-lg",
  };

  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...(loading ? { "aria-busy": true } : {})}
      {...props}
    >
      {loading && (
        <svg
          className="w-4 h-4 mr-2 animate-spin"
          viewBox="0 0 24 24"
          fill="none"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
          />
        </svg>
      )}
      {loading ? "" : children}
    </button>
  );
}
