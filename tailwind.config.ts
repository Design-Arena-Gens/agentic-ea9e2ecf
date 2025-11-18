import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./lib/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f7f7ff",
          100: "#ececff",
          200: "#dcdcff",
          300: "#bcbcfb",
          400: "#8f8ff7",
          500: "#6b6be8",
          600: "#4b4bc7",
          700: "#3a3aa0",
          800: "#2f2f7c",
          900: "#282865"
        }
      }
    }
  },
  plugins: []
};

export default config;
