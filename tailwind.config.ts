import type { Config } from "tailwindcss";

// Maps to CSS custom properties in src/app/globals.css — the palette is
// documented in /BRAND-COLORS.md, extracted from the real Fortis logo and
// hero style reference. Change values in globals.css only.
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        fortis: {
          bg: "var(--fortis-bg)",
          "bg-raised": "var(--fortis-bg-raised)",
          heading: "var(--fortis-heading)",
          body: "var(--fortis-body)",
          muted: "var(--fortis-muted)",
          accent: "var(--fortis-accent)",
          "accent-soft": "var(--fortis-accent-soft)",
          "accent-strong": "var(--fortis-accent-strong)",
          "chrome-1": "var(--fortis-chrome-1)",
          "chrome-2": "var(--fortis-chrome-2)",
          "chrome-3": "var(--fortis-chrome-3)",
          line: "var(--fortis-line)",
        },
        unit: {
          health: "var(--unit-health)",
          legacy: "var(--unit-legacy)",
          wellfinance: "var(--unit-wellfinance)",
          elige: "var(--unit-elige)",
          strategicbi: "var(--unit-strategicbi)",
          aura: "var(--unit-aura)",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-sans)", "sans-serif"],
      },
      maxWidth: {
        container: "1280px",
      },
      letterSpacing: {
        widest2: "0.22em",
      },
    },
  },
  plugins: [],
};

export default config;
