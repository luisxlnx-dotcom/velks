import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#0A0D14",
          900: "#0C1019",
          800: "#131826",
          700: "#1A2032",
          600: "#232A3D",
          500: "#2E3650",
        },
        mist: {
          100: "#EEF0F8",
          300: "#C4C9DC",
          500: "#8B93A7",
          700: "#5B6376",
        },
        signal: {
          violet: "#6C5CE7",
          violetDeep: "#4B3FCB",
          cyan: "#22D3EE",
          emerald: "#34D399",
          amber: "#F5B542",
          rose: "#F0637D",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        "aurora-radial":
          "radial-gradient(60% 60% at 50% 0%, rgba(108,92,231,0.25) 0%, rgba(10,13,20,0) 70%)",
        "beam-gradient":
          "linear-gradient(90deg, rgba(34,211,238,0) 0%, rgba(34,211,238,0.9) 50%, rgba(108,92,231,0) 100%)",
        "grid-lines":
          "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)",
      },
      boxShadow: {
        glass: "0 1px 0 0 rgba(255,255,255,0.06) inset, 0 24px 60px -20px rgba(0,0,0,0.65)",
        glow: "0 0 0 1px rgba(108,92,231,0.4), 0 0 40px rgba(108,92,231,0.25)",
        "glow-cyan": "0 0 0 1px rgba(34,211,238,0.35), 0 0 40px rgba(34,211,238,0.18)",
      },
      keyframes: {
        scan: {
          "0%": { transform: "translateX(-110%)" },
          "100%": { transform: "translateX(110%)" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(0.9)", opacity: "0.8" },
          "80%": { transform: "scale(1.6)", opacity: "0" },
          "100%": { transform: "scale(1.6)", opacity: "0" },
        },
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
      animation: {
        scan: "scan 2.6s cubic-bezier(0.65,0,0.35,1) infinite",
        "pulse-ring": "pulse-ring 2.4s cubic-bezier(0.4,0,0.6,1) infinite",
        float: "float 6s ease-in-out infinite",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [],
};

export default config;
