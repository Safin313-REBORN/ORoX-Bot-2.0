import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        orox: {
          bg: "var(--orox-bg)",
          card: "var(--orox-card)",
          border: "var(--orox-border)",
          text: "var(--orox-text)",
          muted: "var(--orox-muted)",
          accent: "var(--orox-accent)",
          "accent-ink": "var(--orox-accent-ink)",
        },
      },
      fontFamily: {
        sans: ["var(--font-work-sans)", "system-ui", "sans-serif"],
        heading: ["var(--font-outfit)", "system-ui", "sans-serif"],
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-6px)" },
        },
      },
      animation: {
        float: "float 4.5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
