/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Syne'", "sans-serif"],
        body: ["'DM Sans'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      colors: {
        ink: {
          50: "#f0f0f5",
          100: "#e0e0eb",
          200: "#c1c1d6",
          300: "#9393b8",
          400: "#6b6b9a",
          500: "#4a4a7c",
          600: "#373763",
          700: "#27274a",
          800: "#181831",
          900: "#0d0d1c",
          950: "#07070e",
        },
        volt: {
          300: "#d4ff6b",
          400: "#c8ff45",
          500: "#b8ff1a",
          600: "#99e600",
        },
        coral: {
          400: "#ff6b6b",
          500: "#ff4757",
        },
      },
      animation: {
        "fade-up": "fadeUp 0.5s ease forwards",
        "fade-in": "fadeIn 0.3s ease forwards",
        "slide-in": "slideIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "bounce-dot": "bounceDot 1.4s ease-in-out infinite",
        shimmer: "shimmer 2s linear infinite",
        glow: "glow 2s ease-in-out infinite alternate",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: 0, transform: "translateY(20px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: 0 },
          "100%": { opacity: 1 },
        },
        slideIn: {
          "0%": { opacity: 0, transform: "translateX(-20px)" },
          "100%": { opacity: 1, transform: "translateX(0)" },
        },
        bounceDot: {
          "0%, 80%, 100%": { transform: "scale(0)", opacity: 0.5 },
          "40%": { transform: "scale(1)", opacity: 1 },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        glow: {
          "0%": { boxShadow: "0 0 20px rgba(184,255,26,0.3)" },
          "100%": { boxShadow: "0 0 40px rgba(184,255,26,0.7)" },
        },
      },
    },
  },
  plugins: [],
};

