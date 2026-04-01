import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        mono:    ["var(--font-mono)", "Courier New", "monospace"],
        sans:    ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      colors: {
        ink: {
          50:  "#eef2ff",
          100: "#dde6ff",
          200: "#c0ccee",
          300: "#94a8d8",
          400: "#6680b8",
          500: "#4a5f99",
          600: "#374878",
          700: "#263260",
          800: "#182048",
          900: "#0f1530",
          950: "#0a0f1e",
        },
        cyan: {
          400: "#00e5ff",
          500: "#00bcd4",
        },
      },
      fontSize: {
        "2xs":        ["0.65rem", { lineHeight: "1rem" }],
        "display-sm": ["clamp(2rem, 4vw, 3rem)",   { lineHeight: "1.1"  }],
        "display-md": ["clamp(3rem, 6vw, 5rem)",   { lineHeight: "1.05" }],
        "display-lg": ["clamp(4rem, 9vw, 8rem)",   { lineHeight: "1"    }],
      },
      spacing: {
        "18":  "4.5rem",
        "22":  "5.5rem",
        "128": "32rem",
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(20px)" },
          to:   { opacity: "1", transform: "translateY(0)"    },
        },
        shimmer: {
          from: { backgroundPosition: "-200% 0" },
          to:   { backgroundPosition: "200% 0"  },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out forwards",
        "shimmer": "shimmer 2s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
