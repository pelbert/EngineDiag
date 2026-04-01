/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Outfit", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
      },
      colors: {
        panel: {
          DEFAULT: "#0f1419",
          raised: "#161d26",
          border: "#243040",
        },
        accent: {
          ok: "#34d399",
          warn: "#fbbf24",
          alarm: "#f87171",
          cyan: "#22d3ee",
        },
      },
    },
  },
  plugins: [],
};
