/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],

  theme: {
    extend: {
      colors: {
        brand: {
          bg: "#F5F7FA",
          surface: "#FFFFFF",
          soft: "#EFF2F7",
          primary: "#10B981",
          "primary-dark": "#059669",
          "primary-light": "#D1FAE5",
          secondary: "#7C3AED",
          accent: "#F59E0B",
          coral: "#EF4444",
          text: "#111827",
          "text-secondary": "#4B5563",
          muted: "#6B7280",
          border: "#E5E7EB",
          success: "#10B981",
          warning: "#F59E0B",
          error: "#EF4444",
        },
        chart: {
          protein: "#7C3AED",
          carbs: "#F59E0B",
          fats: "#EF4444",
          extra: "#10B981",
        },
      },
      fontFamily: {
        display: ["Inter", "system-ui", "sans-serif"],
        body: ["Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)",
        "card-hover": "0 4px 15px rgba(0,0,0,0.08), 0 2px 6px rgba(0,0,0,0.04)",
        "card-lg": "0 10px 40px rgba(0,0,0,0.08), 0 2px 8px rgba(0,0,0,0.04)",
        glow: "0 0 20px rgba(16, 185, 129, 0.15)",
      },
      borderRadius: {
        card: "1rem",
        "card-lg": "1.5rem",
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-out",
        "slide-up": "slideUp 0.5s ease-out",
        "pulse-soft": "pulseSoft 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.7" },
        },
      },
    },
  },
  plugins: [],
};