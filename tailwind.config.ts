import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./content/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        /* Locked palette — Burnt Sienna & Sand */
        bg: "#3B2418",
        page: "#F5EDE3",
        sand: "#E5C9A8",
        shell: "#EFE0CE",
        surface: "#FBF6EF",
        card: "#FFFFFF",
        primary: "#B3542D",
        accent: "#B3542D",
        "accent-soft": "#C9714A",
        espresso: "#3B2418",
        ink: {
          DEFAULT: "#3B2418",
          soft: "#6B4A36",
          faint: "#9A7C67",
        },
        border: {
          DEFAULT: "#DCC7AE",
          strong: "#C4A88A",
        },
        "text-primary": "#3B2418",
        "text-secondary": "#6B4A36",
      },
      fontFamily: {
        title: ["var(--font-fraunces)", "Georgia", "serif"],
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        shell: "80rem",
      },
      borderRadius: {
        "4xl": "2rem",
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
