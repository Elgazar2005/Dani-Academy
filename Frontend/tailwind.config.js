const withMT = require("@material-tailwind/react/utils/withMT");

module.exports = withMT({
  darkMode: "class",

  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
    "./node_modules/@material-tailwind/react/components/**/*.{js,ts,jsx,tsx}",
    "./node_modules/@material-tailwind/react/theme/components/**/*.{js,ts,jsx,tsx}",
  ],

  theme: {
    extend: {
      colors: {
        // Brand
        brand: {
          DEFAULT: "#2563EB",
          hover: "#1D4ED8",
          dark: "#60A5FA",
          text: "#C4B5FD",
        },

        // Light Mode
        light: {
          background: "#F1F5F9",
          card: "#FFFFFF",
          surface: "#F1F5F9",
          hover: "#E2E8F0",
          border: "#E2E8F0",
          text: "#0F172A",
          muted: "#475569",
          faint: "#64748B",
        },

        // Dark Mode
        dark: {
          background: "#181818",
          card: "#1F1F1F",
          surface: "#272727",
          hover: "#313131",
          border: "#313131",
          text: "#F1F5F9",
          muted: "#A1A1AA",
          faint: "#8B8B94",
        },

        // Chips
        chip: {
          DEFAULT: "#EDE9FE",
          text: "#6D28D9",
          cyan: "#CFFAFE",
          "cyan-text": "#0E7490",

          dark: {
            DEFAULT: "rgba(168, 85, 247, 0.16)",
            text: "#D8B4FE",
            cyan: "#22D3EE",
            "cyan-text": "#67E8F9",
          },
        },

        // Hero
        hero: {
          DEFAULT: "#05060F",
          secondary: "#0E1030",
        },

        // Status
        success: {
          DEFAULT: "#15803D",
          soft: "#DCFCE7",
          dark: "#4ADE80",
        },

        warning: {
          DEFAULT: "#B45309",
          soft: "#FEF3C7",
          dark: "#FBBF24",
        },

        error: {
          DEFAULT: "#B91C1C",
          soft: "#FEE2E2",
          dark: "#F87171",
        },

        // Help Button
        help: {
          DEFAULT: "#1A1C42",
          ring: "#8B5CF6",
        },
      },

      fontFamily: {
        sans: ["Nunito", "sans-serif"],
        mono: ["Geist Mono", "monospace"],
      },
    },
  },

  plugins: [],
});
