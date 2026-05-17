import { Link } from "react-router-dom";
import Card from "../components/Card";
import Button from "../components/Button";

export default function Welcome() {
  const features = [
    {
      icon: (
        <svg className="w-7 h-7 text-brand-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
        </svg>
      ),
      title: "Goal Based",
      desc: "Fat loss, muscle gain or maintenance plans tailored to your BMI and lifestyle.",
      iconBg: "bg-brand-primary-light/40",
    },
    {
      icon: (
        <svg className="w-7 h-7 text-brand-secondary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 002-2V2" /><path d="M7 2v20" /><path d="M21 15V2v0a5 5 0 00-5 5v6c0 1.1.9 2 2 2h3zm0 0v7" />
        </svg>
      ),
      title: "Indian Meals",
      desc: "Dal, roti, rice — affordable, realistic, and culturally familiar meal plans.",
      iconBg: "bg-violet-100 dark:bg-violet-900/30",
    },
    {
      icon: (
        <svg className="w-7 h-7 text-brand-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2a10 10 0 0110 10c0 5.523-4.477 10-10 10S2 17.523 2 12"/>
          <path d="M12 2a10 10 0 00-10 10c0 5.523 4.477 10 10 10s10-4.477 10-10A10 10 0 0012 2z"/>
          <path d="M12 6v6l4 2" />
        </svg>
      ),
      title: "AI Powered",
      desc: "Smart calorie and macro breakdown using intelligent algorithms built for Indian food.",
      iconBg: "bg-amber-100 dark:bg-amber-900/30",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-brand-bg px-4">
      {/* Hero */}
      <div className="mb-4 flex flex-col items-center animate-fade-in">
        <div className="w-16 h-16 rounded-2xl bg-brand-primary/10 flex items-center justify-center mb-6 shadow-glow">
          <svg className="w-8 h-8 text-brand-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2L2 7l10 5 10-5-10-5z" />
            <path d="M2 17l10 5 10-5" />
            <path d="M2 12l10 5 10-5" />
          </svg>
        </div>
        <h1 className="text-4xl sm:text-5xl font-display font-bold text-brand-text tracking-tight text-center animate-slide-up">
          NutriMind <span className="text-brand-primary">AI</span>
        </h1>
        <p className="text-brand-muted mt-3 text-center max-w-lg text-base sm:text-lg leading-relaxed animate-slide-up" style={{ animationDelay: "0.1s" }}>
          Your personalized AI-powered diet planner with budget-friendly Indian meals. Smart nutrition, real results.
        </p>
      </div>

      {/* CTA buttons */}
      <div className="flex gap-3 mt-8 animate-slide-up" style={{ animationDelay: "0.2s" }}>
        <Link to="/register">
          <Button variant="primary" size="lg">Get Started Free</Button>
        </Link>
        <Link to="/login">
          <Button variant="ghost" size="lg">Sign In</Button>
        </Link>
      </div>

      {/* Trust badge */}
      <p className="text-xs text-brand-muted mt-4 animate-fade-in" style={{ animationDelay: "0.4s" }}>
        Trusted by 10,000+ users for their health journey
      </p>

      {/* Feature cards */}
      <div className="relative mt-20 max-w-5xl w-full">
        <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/5 via-transparent to-transparent rounded-3xl pointer-events-none" />
        <div className="grid md:grid-cols-3 gap-6 relative">
          {features.map((f, i) => (
            <Card
              key={i}
              className="text-center p-8 card-hover animate-slide-up"
              style={{ animationDelay: `${0.3 + i * 0.1}s` }}
            >
              <div className="flex justify-center mb-5">
                <div className={`w-14 h-14 rounded-xl ${f.iconBg} flex items-center justify-center`}>
                  {f.icon}
                </div>
              </div>
              <h3 className="font-semibold text-lg text-brand-text">{f.title}</h3>
              <p className="text-brand-muted text-sm mt-2 leading-relaxed">{f.desc}</p>
            </Card>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-20 text-center text-sm text-brand-muted pb-8">
        <p>&copy; 2026 NutriMind AI. All rights reserved.</p>
      </footer>
    </div>
  );
}
