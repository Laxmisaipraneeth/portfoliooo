/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "#05070a",
          soft: "#0a0e12",
          panel: "#0c1116",
          elevated: "#11181f",
        },
        matrix: {
          DEFAULT: "#39ff75",
          dim: "#1fae52",
          deep: "#0d3b1f",
          glow: "#5dff95",
        },
        cyan: {
          DEFAULT: "#3be8ff",
          dim: "#1b9bb3",
        },
        warn: "#ffb454",
        danger: "#ff5d5d",
        line: "rgba(57,255,117,0.14)",
        ink: {
          DEFAULT: "#dfe7e3",
          dim: "#8a9a92",
          faint: "#5a6a62",
        },
      },
      fontFamily: {
        mono: [
          "JetBrains Mono",
          "Fira Code",
          "SF Mono",
          "Menlo",
          "Consolas",
          "monospace",
        ],
        sans: [
          "Inter",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "sans-serif",
        ],
        deva: ['"Noto Sans Devanagari"', "Inter", "serif"],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(57,255,117,0.18), 0 0 24px -6px rgba(57,255,117,0.35)",
        "glow-cyan":
          "0 0 0 1px rgba(59,232,255,0.18), 0 0 24px -6px rgba(59,232,255,0.35)",
        panel: "0 12px 40px -16px rgba(0,0,0,0.8)",
      },
      animation: {
        blink: "blink 1.1s steps(1) infinite",
        "pulse-glow": "pulseGlow 2.4s ease-in-out infinite",
        "scan-y": "scanY 7s linear infinite",
        flicker: "flicker 4s linear infinite",
        "fade-in": "fadeIn 0.5s ease forwards",
      },
      keyframes: {
        blink: { "0%,49%": { opacity: "1" }, "50%,100%": { opacity: "0" } },
        pulseGlow: {
          "0%,100%": { opacity: "0.55" },
          "50%": { opacity: "1" },
        },
        scanY: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
        flicker: {
          "0%,100%": { opacity: "0.9" },
          "92%": { opacity: "0.9" },
          "93%": { opacity: "0.6" },
          "94%": { opacity: "0.9" },
        },
        fadeIn: {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
