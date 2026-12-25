import type { Config } from "tailwindcss";

const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

// Design tokens for "The desk". Spec: docs/superpowers/specs/2026-12-25-desk-design.md
const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: token("paper"),
        surface: token("surface"),
        ink: token("ink"),
        muted: token("muted"),
        rule: token("rule"),
        accent: token("accent"),
        "accent-soft": token("accent-soft"),
        "on-accent": token("on-accent"),
        chart: token("chart"),
        wall: token("wall"),
        band: token("band"),
        wood: { DEFAULT: token("wood"), top: token("wood-top"), edge: token("wood-edge") },
        // Spines of the skill books. The same in both themes, with cream text at AA contrast or better.
        book: { rust: "#a34a2c", teal: "#3a6070", ochre: "#80590f", moss: "#476a49", plum: "#73506f", page: "#fff8ec" },
      },
      fontFamily: {
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        mono: ["ui-monospace", "monospace"],
      },
      fontSize: {
        label: ["0.75rem", { lineHeight: "1rem", letterSpacing: "0.04em" }],
        hero: ["clamp(2.625rem, 4.9vw, 4.375rem)", { lineHeight: "1.02", letterSpacing: "-0.022em" }],
        title: ["clamp(2.125rem, 4.4vw, 3.375rem)", { lineHeight: "1.04", letterSpacing: "-0.02em" }],
        "card-title": ["clamp(1.75rem, 2.8vw, 2.25rem)", { lineHeight: "1.08", letterSpacing: "-0.015em" }],
        "item-title": ["1.5rem", { lineHeight: "1.15", letterSpacing: "-0.01em" }],
        stat: ["clamp(2.75rem, 5vw, 4.25rem)", { lineHeight: "1", letterSpacing: "-0.03em" }],
      },
      spacing: {
        cell: "1.75rem",
        "section-sm": "4rem",
        section: "5.5rem",
      },
      maxWidth: {
        page: "75rem",
        prose: "65ch",
        scene: "77.5rem",
      },
      minWidth: {
        // Keeps the objects big enough to tap on phones, where the scene scrolls sideways.
        scene: "51.25rem",
      },
      aspectRatio: {
        cover: "720 / 380",
      },
      borderRadius: {
        tag: "4px",
        control: "10px",
        card: "16px",
      },
      boxShadow: {
        lift: "0 18px 40px -24px rgb(var(--ink) / 0.45)",
        frame: "0 20px 40px -28px rgb(var(--ink) / 0.6)",
      },
      keyframes: {
        "fade-in": {
          from: { opacity: "0", transform: "translateY(4px)" },
          to: { opacity: "1", transform: "none" },
        },
        beacon: {
          "0%": { boxShadow: "0 0 0 0 rgb(var(--accent) / 0.55)" },
          "70%, 100%": { boxShadow: "0 0 0 0.8rem rgb(var(--accent) / 0)" },
        },
      },
      animation: {
        "fade-in": "fade-in 200ms cubic-bezier(0.16, 1, 0.3, 1)",
        beacon: "beacon 2.6s ease-out infinite",
      },
      transitionDuration: {
        DEFAULT: "200ms",
        fast: "150ms",
        slow: "250ms",
      },
      transitionTimingFunction: {
        DEFAULT: "cubic-bezier(0.16, 1, 0.3, 1)",
        "out-soft": "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
