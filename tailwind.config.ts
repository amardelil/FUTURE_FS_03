import type { Config } from "tailwindcss";

// Addis Bet Properties design system — Phase 2.
// "Modern Ethiopian luxury real estate": light theme, warm neutrals,
// deep navy text, gold/amber accent. See /style-guide for a live view.
const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Backgrounds
        cream: "#FFFFFF", // primary page background
        "warm-white": "#FBF9F5", // slightly warmer alt background
        beige: "#F5F1E8", // subtle alternating-section background
        // Text / structure
        navy: {
          DEFAULT: "#1C2431", // primary headings + body text
          light: "#3D4657", // secondary/muted text
        },
        charcoal: "#2A2A28",
        // Accent
        gold: {
          DEFAULT: "#C6912F", // primary accent — buttons, links, highlights
          light: "#E4B75C", // hover / lighter accent fills
          dark: "#9C7124", // pressed state, small text-on-light accents
        },
        // Borders / dividers
        line: "#E7E1D3", // thin borders, card outlines
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        card: "1rem", // 16px — property cards, images
        btn: "0.5rem", // 8px — buttons, inputs
      },
      boxShadow: {
        soft: "0 4px 20px -4px rgba(28, 36, 49, 0.08)",
        "soft-lg": "0 12px 40px -8px rgba(28, 36, 49, 0.12)",
      },
      maxWidth: {
        content: "1280px",
      },
      keyframes: {
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-in-up": "fadeInUp 0.6s ease-out both",
      },
      transitionTimingFunction: {
        smooth: "cubic-bezier(0.4, 0, 0.2, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
