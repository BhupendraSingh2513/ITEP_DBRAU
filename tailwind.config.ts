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
        navy: {
          DEFAULT: "#0F294A",
          50: "#EEF3F9",
          100: "#D5E1EF",
          700: "#173C6B",
          800: "#0F294A",
          900: "#091B33",
        },
        maroon: {
          DEFAULT: "#7A1C1C",
          50: "#FBF0F0",
          100: "#F4D6D6",
          700: "#8F2222",
          800: "#7A1C1C",
          900: "#581212",
        },
        gold: {
          DEFAULT: "#C59B27",
          50: "#FCF8EB",
          100: "#F7ECCB",
          500: "#C59B27",
          600: "#A8811B",
        },
        alabaster: "#F8FAFC",
      },
      fontFamily: {
        serif: ["var(--font-merriweather)", "Georgia", "serif"],
        sans: ["var(--font-plus-jakarta)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        institutional: "0 4px 24px -4px rgba(15, 41, 74, 0.08)",
        card: "0 2px 12px -2px rgba(15, 41, 74, 0.06)",
      },
    },
  },
  plugins: [],
};

export default config;
