import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        luxury: {
          dark: "#1a1a1a",
          black: "#0a0a0a",
          charcoal: "#333333",
          white: "#f5f5f5",
          gold: "#FFD700",
          yellow: "#FFC107",
        },
      },
      fontFamily: {
        serif: ["Playfair Display", "serif"],
        sans: ["Poppins", "sans-serif"],
      },
      boxShadow: {
        luxury: "0 10px 40px rgba(0, 0, 0, 0.3)",
        "luxury-hover": "0 15px 60px rgba(255, 215, 0, 0.2)",
      },
      spacing: {
        section: "5rem",
      },
    },
  },
  plugins: [],
};

export default config;
