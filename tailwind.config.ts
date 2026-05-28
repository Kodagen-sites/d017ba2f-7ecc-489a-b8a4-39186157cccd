import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Ocean-mint brand palette
        primary: "#2E7F8C",       // deep teal — buttons, links, accents
        accent: "#A8D9D0",        // medium teal — surfaces, borders
        bg: "#EAF7F5",            // very light mint — page background
        dark: "#0E3A47",          // dark navy — hero bg, CTA sections, text
        "teal-light": "#EAF7F5",
        "teal-mid": "#A8D9D0",
        "teal-deep": "#2E7F8C",
        "navy": "#0E3A47",
      },
      fontFamily: {
        display: ["var(--font-instrument)", "Georgia", "serif"],
        body: ["var(--font-work-sans)", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "Menlo", "monospace"],
      },
      fontSize: {
        hero: ["clamp(3rem,8vw,7rem)", { lineHeight: "0.95", letterSpacing: "-0.025em" }],
        "display-xl": ["clamp(2.5rem,6vw,5.5rem)", { lineHeight: "1", letterSpacing: "-0.02em" }],
        "display-lg": ["clamp(2rem,4.5vw,4rem)", { lineHeight: "1.05", letterSpacing: "-0.015em" }],
      },
      spacing: {
        section: "clamp(48px,6vw,96px)",
      },
      backgroundImage: {
        "teal-gradient": "linear-gradient(135deg, #EAF7F5 0%, #A8D9D0 50%, #2E7F8C 100%)",
        "ocean-gradient": "linear-gradient(180deg, #0E3A47 0%, #2E7F8C 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
