import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#166534",
          50: "#eef7f0",
          100: "#d7ecdb",
          200: "#aed8b8",
          300: "#7fbe93",
          400: "#4b9f6d",
          500: "#2d7f50",
          600: "#1f6b40",
          700: "#166534",
          800: "#134f2a",
          900: "#0f3f22",
          950: "#082414",
        },
        secondary: {
          DEFAULT: "#8B5E3C",
          50: "#f7f1ea",
          100: "#ecdfcd",
          200: "#d8bd9c",
          300: "#c39b6d",
          400: "#a97c4f",
          500: "#8B5E3C",
          600: "#744c31",
          700: "#5c3c27",
          800: "#452d1d",
          900: "#2e1e13",
        },
        accent: {
          DEFAULT: "#F59E0B",
          50: "#fef8ec",
          100: "#fdedc8",
          200: "#fbd88c",
          300: "#f9c250",
          400: "#f7ad2e",
          500: "#F59E0B",
          600: "#c67e08",
          700: "#94600a",
        },
        ink: {
          DEFAULT: "#1F2937",
          light: "#4B5563",
        },
        cream: "#FBF9F4",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        tag: "0 6px 20px -6px rgba(22, 101, 52, 0.35)",
        card: "0 4px 24px -4px rgba(31, 41, 55, 0.12)",
      },
      keyframes: {
        "sway": {
          "0%, 100%": { transform: "rotate(-1.5deg)" },
          "50%": { transform: "rotate(1.5deg)" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        sway: "sway 4s ease-in-out infinite",
        "fade-up": "fade-up 0.6s ease-out forwards",
      },
    },
  },
  plugins: [],
};

export default config;
