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
        emerald: {
          DEFAULT: "#006747",
          50: "#e6f5f0",
          100: "#b3e0d1",
          200: "#80ccb2",
          300: "#4db893",
          400: "#1aa474",
          500: "#006747",
          600: "#005239",
          700: "#003d2b",
          800: "#00281d",
          900: "#00130f",
        },
        gold: {
          DEFAULT: "#D4AF37",
          50: "#faf8f0",
          100: "#f5efd8",
          200: "#ebdfb1",
          300: "#e1cf8a",
          400: "#d7bf63",
          500: "#D4AF37",
          600: "#a98c2c",
          700: "#7e6921",
          800: "#534616",
          900: "#28230b",
        },
        onyx: {
          DEFAULT: "#1A1A1A",
          50: "#e6e6e6",
          100: "#b3b3b3",
          200: "#808080",
          300: "#4d4d4d",
          400: "#333333",
          500: "#1A1A1A",
          600: "#141414",
          700: "#0f0f0f",
          800: "#0a0a0a",
          900: "#050505",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["var(--font-playfair)", "ui-serif", "Georgia", "serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
      },
      typography: {
        DEFAULT: {
          css: {
            fontFamily: "var(--font-inter), ui-sans-serif, system-ui, sans-serif",
            h1: {
              fontFamily: "var(--font-playfair), ui-serif, Georgia, serif",
            },
            h2: {
              fontFamily: "var(--font-playfair), ui-serif, Georgia, serif",
            },
            h3: {
              fontFamily: "var(--font-playfair), ui-serif, Georgia, serif",
            },
            h4: {
              fontFamily: "var(--font-playfair), ui-serif, Georgia, serif",
            },
            h5: {
              fontFamily: "var(--font-playfair), ui-serif, Georgia, serif",
            },
            h6: {
              fontFamily: "var(--font-playfair), ui-serif, Georgia, serif",
            },
          },
        },
      },
    },
  },
  plugins: [],
};

export default config;
