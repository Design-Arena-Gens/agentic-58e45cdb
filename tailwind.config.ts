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
        primary: "#00D2FF",
        accent: "#7D2AE8",
        surface: "#0E1018",
        "surface-light": "#151926",
        "surface-muted": "#1E2333"
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"]
      },
      boxShadow: {
        glow: "0 0 30px rgba(0, 210, 255, 0.35)"
      }
    }
  },
  plugins: []
};

export default config;
