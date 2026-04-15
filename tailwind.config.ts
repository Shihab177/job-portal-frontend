import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#33A197",
          dark: "#0D1117",
          muted: "#EAF7F5",
          ink: "#111827",
          soft: "#6B7280",
          line: "#DCE9E7"
        }
      },
      fontFamily: {
        sans: ["var(--font-manrope)", "sans-serif"]
      },
      boxShadow: {
        panel: "0 14px 40px rgba(17, 24, 39, 0.08)"
      },
      backgroundImage: {
        hero:
          "radial-gradient(circle at 20% 20%, rgba(255,125,64,0.18), transparent 24%), radial-gradient(circle at 80% 30%, rgba(51,161,151,0.18), transparent 24%), linear-gradient(180deg, #171717 0%, #060606 100%)"
      }
    }
  },
  plugins: []
};

export default config;
