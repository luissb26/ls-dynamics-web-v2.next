import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: {
        "2xl": "1280px",
      },
    },
    extend: {
      colors: {
        // Base surfaces — values live in CSS variables so they can flip
        // between light and dark themes (see globals.css)
        deep: "rgb(var(--color-deep) / <alpha-value>)",
        panel: "rgb(var(--color-panel) / <alpha-value>)",
        panel2: "rgb(var(--color-panel2) / <alpha-value>)",
        line: "rgb(var(--color-line) / <alpha-value>)",

        // Text
        ink: "rgb(var(--color-ink) / <alpha-value>)",
        muted: "rgb(var(--color-muted) / <alpha-value>)",
        faint: "rgb(var(--color-faint) / <alpha-value>)",

        // Accent: technology (cool) — same hue family in both themes,
        // tuned per-theme for contrast in globals.css
        signal: {
          DEFAULT: "rgb(var(--color-signal) / <alpha-value>)",
          soft: "rgb(var(--color-signal-soft) / <alpha-value>)",
        },
        // Accent: measurable result (warm) — used ONLY for figures/metrics
        result: {
          DEFAULT: "rgb(var(--color-result) / <alpha-value>)",
          soft: "rgb(var(--color-result-soft) / <alpha-value>)",
        },
        // Fixed near-black used for text painted ON TOP of the bright
        // signal-gradient buttons — intentionally NOT theme-aware, so
        // button text stays readable in both light and dark mode.
        onaccent: "#04070D",
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
      backgroundImage: {
        "grid-fade":
          "linear-gradient(to bottom, rgba(45,212,232,0.08), transparent 60%)",
        "signal-gradient": "linear-gradient(90deg, #4F7CFF 0%, #2DD4E8 100%)",
      },
      keyframes: {
        scanline: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.2" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "log-in": {
          "0%": { opacity: "0", transform: "translateY(6px)" },
          "10%": { opacity: "1", transform: "translateY(0)" },
          "90%": { opacity: "1" },
          "100%": { opacity: "0" },
        },
      },
      animation: {
        scanline: "scanline 6s linear infinite",
        blink: "blink 1.6s ease-in-out infinite",
        "fade-up": "fade-up 0.6s ease-out forwards",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
export default config;
