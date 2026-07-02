import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        pearl: "#FFFDFC",
        ivory: "#F8F3EE",
        champagne: "#EFE2D5",
        blush: "#D9B8B0",
        mauve: "#B68A92",
        gold: "#C6A86A",
        "gold-dark": "#9C7B3E",
        ink: "#2B2320",
        muted: "#7B6A64"
      },
      fontFamily: {
        display: ["var(--font-amiri)", "serif"],
        body: ["var(--font-naskh)", "serif"]
      },
      boxShadow: {
        luxury: "0 28px 90px rgba(43, 35, 32, 0.12)",
        glow: "0 0 44px rgba(198, 168, 106, 0.22)"
      }
    }
  },
  plugins: []
};

export default config;
