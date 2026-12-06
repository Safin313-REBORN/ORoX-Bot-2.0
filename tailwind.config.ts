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
        sans: ['"Doto"', '"Geist Pixel"', "ui-monospace", "monospace"],
        heading: ['"Doto"', '"Geist Pixel"', "ui-monospace", "monospace"],
        mono: ['"Geist Pixel"', '"Doto"', "ui-monospace", "monospace"],
        serif: ['"Cinzel"', '"Forum"', "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
