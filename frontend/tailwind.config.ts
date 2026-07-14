import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: "#FAFAF8",
          dim: "#F2F1ED",
        },
        ink: {
          50: "#EEF2FF",
          100: "#E0E7FF",
          400: "#5B7FE0",
          500: "#3457D5",
          600: "#2A46B0",
          700: "#1E3A8A",
          900: "#101B3F",
        },
        canvas: {
          dark: "#09090B",
          panel: "#131316",
          border: "#232327",
        },
        accent: {
          amber: "#C08B2E",
        },
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      borderRadius: {
        xs: "4px",
        sm: "6px",
        md: "10px",
        lg: "14px",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(16, 27, 63, 0.06), 0 8px 24px -12px rgba(16, 27, 63, 0.12)",
      },
      keyframes: {
        caret: {
          "0%, 49%": { opacity: "1" },
          "50%, 100%": { opacity: "0" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        caret: "caret 0.9s steps(1) infinite",
        "fade-up": "fade-up 0.5s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
