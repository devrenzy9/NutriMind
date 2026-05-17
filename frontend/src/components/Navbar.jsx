import { useLocation, useNavigate } from "react-router-dom";

export default function Navbar({ onToggleDark, isDark }) {
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path) => location.pathname === path;

  const linkClass = (path) =>
    `px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
      isActive(path)
        ? "text-brand-primary bg-brand-primary-light/40"
        : "text-brand-text-secondary hover:text-brand-primary hover:bg-brand-soft"
    }`;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-brand-surface/95 backdrop-blur-xl border-b border-brand-border shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 h-16">
        {/* Logo */}
        <button
          onClick={() => navigate("/dashboard")}
          className="flex items-center gap-2 text-xl font-display font-bold tracking-tight text-brand-primary hover:opacity-80 transition-opacity"
        >
          <svg
            className="w-7 h-7 text-brand-primary"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 2L2 7l10 5 10-5-10-5z" />
            <path d="M2 17l10 5 10-5" />
            <path d="M2 12l10 5 10-5" />
          </svg>
          <span>NutriMind</span>
        </button>

        {/* Nav links */}
        <div className="flex items-center gap-2">
          <button onClick={() => navigate("/dashboard")} className={linkClass("/dashboard")}>
            Dashboard
          </button>
          <button onClick={() => navigate("/profile")} className={linkClass("/profile")}>
            Profile
          </button>
          <button onClick={() => navigate("/weight")} className={linkClass("/weight")}>
            Weight
          </button>

          {/* Dark mode toggle */}
          {onToggleDark && (
            <button
              onClick={onToggleDark}
              className="ml-2 p-2 rounded-lg text-brand-muted hover:text-brand-text hover:bg-brand-soft transition-all duration-200"
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            >
              {isDark ? (
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="5" /><line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" /><line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" /><line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" /><line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                </svg>
              ) : (
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
                </svg>
              )}
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
