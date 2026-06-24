/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        jarvis: {
          dark:    "#050a0f",
          darker:  "#020609",
          panel:   "#0a1520",
          border:  "#0d2235",
          primary: "#00e5ff",
          glow:    "#00f0ff",
          accent:  "#0080ff",
          dim:     "#004466",
          text:    "#a0d8ef",
          muted:   "#3a6b8a",
          danger:  "#ff2266",
          warn:    "#ffaa00",
          success: "#00ff88",
        },
      },
      fontFamily: {
        mono: ["'JetBrains Mono'", "'Fira Code'", "monospace"],
        sans: ["'Outfit'", "'Inter'", "sans-serif"],
        display: ["'Exo 2'", "'Outfit'", "sans-serif"],
      },
      backgroundImage: {
        "jarvis-grid": `
          linear-gradient(rgba(0,229,255,0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0,229,255,0.03) 1px, transparent 1px)
        `,
        "jarvis-radial": "radial-gradient(ellipse at center, rgba(0,229,255,0.08) 0%, transparent 70%)",
        "jarvis-glow":   "radial-gradient(circle, rgba(0,229,255,0.15) 0%, transparent 60%)",
      },
      backgroundSize: {
        grid: "40px 40px",
      },
      boxShadow: {
        "glow-sm": "0 0 8px rgba(0,229,255,0.4)",
        "glow-md": "0 0 16px rgba(0,229,255,0.5), 0 0 32px rgba(0,229,255,0.2)",
        "glow-lg": "0 0 24px rgba(0,229,255,0.6), 0 0 60px rgba(0,229,255,0.25), 0 0 120px rgba(0,229,255,0.1)",
        "glow-xl": "0 0 40px rgba(0,229,255,0.7), 0 0 80px rgba(0,229,255,0.35), 0 0 160px rgba(0,229,255,0.15)",
        "inner-glow": "inset 0 0 20px rgba(0,229,255,0.2)",
        "glass": "0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.05)",
        "panel": "0 4px 24px rgba(0,0,0,0.6), 0 0 0 1px rgba(0,229,255,0.1)",
      },
      borderColor: {
        "glow": "rgba(0,229,255,0.4)",
        "glow-dim": "rgba(0,229,255,0.15)",
      },
      keyframes: {
        "spin-slow": {
          from: { transform: "rotate(0deg)" },
          to:   { transform: "rotate(360deg)" },
        },
        "spin-reverse": {
          from: { transform: "rotate(360deg)" },
          to:   { transform: "rotate(0deg)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.6", transform: "scale(1)" },
          "50%":       { opacity: "1",   transform: "scale(1.08)" },
        },
        "pulse-ring": {
          "0%":   { transform: "scale(0.9)", opacity: "1" },
          "100%": { transform: "scale(1.6)", opacity: "0" },
        },
        "flicker": {
          "0%, 100%": { opacity: "1" },
          "50%":       { opacity: "0.85" },
          "75%":       { opacity: "0.95" },
        },
        "scan-line": {
          "0%":   { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100vh)" },
        },
        "data-stream": {
          "0%":   { transform: "translateY(0)",     opacity: "0" },
          "10%":  { opacity: "1" },
          "90%":  { opacity: "1" },
          "100%": { transform: "translateY(-20px)", opacity: "0" },
        },
        "fade-in-up": {
          "0%":   { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "slide-in-left": {
          "0%":   { opacity: "0", transform: "translateX(-20px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        "slide-in-right": {
          "0%":   { opacity: "0", transform: "translateX(20px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        "blink": {
          "0%, 100%": { opacity: "1" },
          "50%":       { opacity: "0" },
        },
        "radar-sweep": {
          "0%":   { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        "status-pulse": {
          "0%, 100%": { boxShadow: "0 0 4px rgba(0,229,255,0.6)" },
          "50%":       { boxShadow: "0 0 16px rgba(0,229,255,1), 0 0 32px rgba(0,229,255,0.4)" },
        },
      },
      animation: {
        "spin-slow":     "spin-slow 20s linear infinite",
        "spin-medium":   "spin-slow 12s linear infinite",
        "spin-fast":     "spin-slow 6s linear infinite",
        "spin-reverse":  "spin-reverse 15s linear infinite",
        "pulse-glow":    "pulse-glow 3s ease-in-out infinite",
        "pulse-ring":    "pulse-ring 2.5s ease-out infinite",
        "flicker":       "flicker 4s ease-in-out infinite",
        "scan-line":     "scan-line 6s linear infinite",
        "data-stream":   "data-stream 3s ease-in-out infinite",
        "fade-in-up":    "fade-in-up 0.4s ease-out forwards",
        "slide-in-left": "slide-in-left 0.35s ease-out forwards",
        "slide-in-right":"slide-in-right 0.35s ease-out forwards",
        "blink":         "blink 1.2s step-end infinite",
        "radar":         "radar-sweep 4s linear infinite",
        "status-pulse":  "status-pulse 2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
}
