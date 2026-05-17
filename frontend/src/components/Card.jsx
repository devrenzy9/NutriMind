export default function Card({ className = "", children, variant = "default" }) {
  const variants = {
    default: "card",
    elevated: "card shadow-card-lg",
    soft: "bg-brand-soft border-transparent hover:shadow-card hover:-translate-y-0.5 transition-all duration-200",
    gradient: "bg-gradient-to-br from-brand-primary-light/30 to-white card-hover",
  };

  return (
    <div className={`${variants[variant]} ${className}`}>
      {children}
    </div>
  );
}
