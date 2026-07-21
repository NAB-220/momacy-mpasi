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
        background: "#F5F0E8",
        brand: {
          cream: "#F5F0E8",
          blue: "#3B7FB8",
          coral: "#E8804A",
          teal: "#5B9279",
        }
      },
    },
  },
  plugins: [],
};
export default config;
