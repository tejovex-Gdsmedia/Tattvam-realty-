import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          // Site surfaces
          ivory: "#F8F6F0",
          "ivory-dim": "#EFEBE1",
          charcoal: "#1A1A1A",
          "charcoal-soft": "#262626",
          white: "#FFFFFF",
          // Text
          ink: "#1A1A1A",
          "ink-soft": "#4A4A48",
          "on-dark": "#F3F1EA",
          "on-dark-soft": "#C9C6BC",
          // Gold — the brand accent, derived from the logo. Reserved for
          // buttons, rules, icons and large headings; never small text on
          // ivory (fails WCAG AA — see CLAUDE.md).
          "gold-light": "#E8CF86",
          gold: "#C9A24B",
          "gold-dark": "#9A7420",
          // A deeper bronze for small/normal text on the ivory background.
          // gold-dark itself only passes WCAG AA at large sizes (~4:1 on
          // ivory) — this passes comfortably (~5.8:1) at any size. See
          // CLAUDE.md: gold is never used for small body text on ivory.
          "gold-text": "#7A5B1A",
        },
      },
      fontFamily: {
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        display: ["var(--font-heading)", "Georgia", "serif"],
      },
      maxWidth: {
        "8xl": "88rem",
      },
      borderRadius: {
        sm: "var(--radius-sm)",
        DEFAULT: "var(--radius-sm)",
        md: "var(--radius-md)",
      },
      boxShadow: {
        soft: "var(--shadow-soft)",
        gold: "var(--shadow-gold)",
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #E8CF86 0%, #C9A24B 55%, #9A7420 100%)",
      },
      transitionTimingFunction: {
        signature: "cubic-bezier(0.6, 0.08, 0.02, 0.99)",
      },
    },
  },
  plugins: [],
};

export default config;
