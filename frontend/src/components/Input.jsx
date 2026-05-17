export default function Input({ label, error, className = "", ...props }) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label
          htmlFor={props?.id || props?.name}
          className="text-sm font-medium text-brand-text-secondary transition-colors"
        >
          {label}
        </label>
      )}
      <input
        id={props?.id || props?.name}
        className={`input-field ${className}`}
        {...props}
      />
      {error && <p className="text-xs text-brand-error mt-0.5 font-medium">{error}</p>}
    </div>
  );
}
