import type { Config } from "tailwindcss";

// Palette mirrors the app's expo/constants/colors.ts
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#020204",
        surface: "#141417",
        card: "#1B1B1F",
        elevated: "#202024",
        line: "#2A2A2E",
        "line-light": "#3A3A3E",
        ink: "#F6F6F6",
        "ink-2": "#BEC0C5",
        "ink-3": "#95979F",
        amber: {
          DEFAULT: "#FAB01C",
          dark: "#CD8810",
          deep: "#B45309",
          light: "#FFCE61",
        },
        teal: { DEFAULT: "#14B8A6" },
        live: "#10B981",
        alert: "#FF3B30",
      },
      fontFamily: {
        sans: [
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
        // Chakra Petch Bold Italic — matches the BOUNTY wordmark (same font as the app)
        display: ["var(--font-display)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 60px -10px rgba(250, 176, 28, 0.35)",
        "glow-lg": "0 30px 90px -20px rgba(250, 176, 28, 0.45)",
      },
      backgroundImage: {
        "amber-card": "linear-gradient(135deg, #F7A614 0%, #E0820E 55%, #B45309 100%)",
      },
      keyframes: {
        ping2: {
          "0%": { transform: "scale(0.6)", opacity: "0.6" },
          "100%": { transform: "scale(1.6)", opacity: "0" },
        },
        sweep: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        dash: {
          "0%": { transform: "translateX(0) skewX(-24deg)", opacity: "0" },
          "40%": { opacity: "1" },
          "100%": { transform: "translateX(-24px) skewX(-24deg)", opacity: "0" },
        },
      },
      animation: {
        ping2: "ping2 2.4s ease-out infinite",
        sweep: "sweep 5s linear infinite",
        dash: "dash 1.6s ease-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
