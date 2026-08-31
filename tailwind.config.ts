import type { Config } from "tailwindcss";

// NOTE: This is the Phase 1 baseline config. The Addis Bet design system
// (colors, fonts, spacing scale, animations) will be defined in Phase 2
// and merged into the `theme.extend` block below — intentionally left
// minimal for now so Phase 1 stays scoped to setup only.
const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};

export default config;
