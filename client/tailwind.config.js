/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Poppins", "sans-serif"],
        display: ["Poppins", "sans-serif"],
      },
      colors: {
        dark: {
          50:  "#F8FAFC",
          100: "#F1F5F9",
          200: "#CBD5E1",
          300: "#94A3B8",
          400: "#64748B",
          500: "#475569",
          600: "#334155",
          700: "#1E293B",
          800: "#0F172A",
          900: "#020617",
        },
        emerald: {
          DEFAULT: "#10B981", // vibrant mint
          dark:    "#059669",
        },
        sky: {
          DEFAULT: "#0EA5E9", // bright sky
          dark:    "#0284C7",
        },
        rose: {
          DEFAULT: "#F43F5E", // vibrant rose
          dark:    "#E11D48",
        },
        violet: {
          DEFAULT: "#8B5CF6", // electric violet
          dark:    "#6D28D9",
        },
        amber: {
          DEFAULT: "#F59E0B",
          dark:    "#D97706"
        }
      },
      backgroundImage: {
        "grad-primary": "linear-gradient(135deg, #8B5CF6 0%, #0EA5E9 100%)",
        "grad-card":    "linear-gradient(145deg, #0F172A 0%, #020617 100%)",
        "grad-glow":    "radial-gradient(ellipse at center, #8B5CF630 0%, transparent 70%)",
      },
      boxShadow: {
        "glow-emerald": "0 0 20px rgba(0,229,255,0.4)",
        "glow-sky":     "0 0 20px rgba(59,130,246,0.4)",
        "glow-rose":    "0 0 20px rgba(217,70,239,0.4)",
        "glow-violet":  "0 0 20px rgba(139,92,246,0.4)",
        "card":         "0 8px 32px rgba(0,0,0,0.5)",
      },
      animation: {
        "fade-in":    "fadeIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "slide-up":   "slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "float":      "float 4s ease-in-out infinite",
        "pulse-slow": "pulse 4s ease-in-out infinite",
      },
      keyframes: {
        fadeIn:  { from: { opacity: 0 }, to: { opacity: 1 } },
        slideUp: { from: { opacity: 0, transform: "translateY(30px)" }, to: { opacity: 1, transform: "translateY(0)" } },
        float:   { "0%,100%": { transform: "translateY(0px)" }, "50%": { transform: "translateY(-10px)" } },
      },
    },
  },
  plugins: [],
};
