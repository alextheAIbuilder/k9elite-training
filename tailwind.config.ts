import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        green: {
          950: "#022c22",
          900: "#064E3B",
          800: "#065f46",
          700: "#047857",
          600: "#059669",
        },
        tan: {
          100: "#f5ede0",
          200: "#ecdcc8",
          300: "#D2B48C",
          400: "#c4a070",
          500: "#b08850",
        },
      },
      fontFamily: {
        archivo: ["var(--font-archivo)", "sans-serif"],
        inter: ["var(--font-inter)", "sans-serif"],
      },
      backgroundImage: {
        "hero-pattern": "url('/hero-bg.jpg')",
      },
    },
  },
  plugins: [],
};

export default config;
