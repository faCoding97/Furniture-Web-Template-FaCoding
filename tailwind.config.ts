import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{json}",
  ],
  theme: {
    extend: {
      boxShadow: {
        soft: "0 2px 8px rgba(0,0,0,0.06)",
        lift: "0 8px 24px rgba(0,0,0,0.12)",
      },
      borderRadius: {
        "2xl": "1rem",
      },
    },
  },
  plugins: [],
};
export default config;