import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        vanta: {
          black: "#000000",
          blue: "#55C7FF",
          ice: "#E9F8FF",
          graphite: "#111111",
          steel: "#A9B2B9"
        }
      },
      fontFamily: {
        display: ["var(--font-display)", "Arial Black", "Impact", "sans-serif"],
        sans: ["var(--font-sans)", "Inter", "Arial", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 40px rgba(85, 199, 255, 0.28)",
        hard: "8px 8px 0 #000"
      },
      animation: {
        marquee: "marquee 26s linear infinite",
        float: "float 6s ease-in-out infinite",
        pulseGlow: "pulseGlow 2.8s ease-in-out infinite"
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" }
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" }
        },
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 0 rgba(85, 199, 255, 0)" },
          "50%": { boxShadow: "0 0 45px rgba(85, 199, 255, 0.34)" }
        }
      }
    }
  },
  plugins: []
};

export default config;
