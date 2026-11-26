import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: { emerald: "#0d4a3e", forest: "#1a6b57" },
        surface: { ivory: "#faf6ee", charcoal: "#1a1a1a" },
        accent: { gold: "#c9a961", amber: "#e8a94a" },
      },
    },
  },
  plugins: [],
};

export default config;
