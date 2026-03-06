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
        "brand-dark": "#193590",
        "brand-blue": "#1C3E9C",
        "text-primary": "#474555",
        "text-light": "#E4E4E4",
      },
      fontFamily: {
        "pt-sans": ["PT Sans", "sans-serif"],
        "open-sans": ["Open Sans", "sans-serif"],
        helvetica: ["Helvetica Neue", "Helvetica", "Arial", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
