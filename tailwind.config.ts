import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#101820",
        slate: "#34414f",
        ivory: "#f7f4ef",
        mist: "#e7eceb",
        teal: "#0f766e",
        copper: "#b86b43"
      },
      fontFamily: {
        sans: ["Segoe UI", "Arial", "sans-serif"],
        display: ["Segoe UI", "Arial", "sans-serif"]
      },
      boxShadow: {
        premium: "0 24px 80px rgba(16, 24, 32, 0.12)"
      }
    }
  },
  plugins: []
};

export default config;
