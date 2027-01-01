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
          bg: "#0A0A0B",
          card: "#121214",
          border: "rgba(255,255,255,0.09)",
          text: "#F3F3F0",
          muted: "#8B8B92",
          accent: "#FF5B2E",
          "accent-ink": "#FFFFFF",
          eye: "#F6EFD9",
        },
      },
      fontFamily: {
        sans: ["var(--font-active-sans)", "var(--font-inter)", "system-ui", "sans-serif"],
        heading: ["var(--font-active-heading)", "var(--font-heading)", "var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
