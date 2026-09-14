/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#0A0E14",
          900: "#0D1220",
          800: "#131A2B",
          700: "#1B2438",
          600: "#2A3550",
          500: "#455170",
          400: "#6C7793",
          300: "#98A2B8",
          200: "#C4CAD8",
          100: "#E7E9EF",
          50: "#F5F6F9",
        },
        signal: {
          violet: "#7C6CF6",
          blue: "#4C8DFF",
          teal: "#2FD1B5",
          amber: "#F5A65B",
        },
        surface: {
          base: "var(--surface-base)",
          raised: "var(--surface-raised)",
          overlay: "var(--surface-overlay)",
        },
        content: {
          primary: "var(--content-primary)",
          secondary: "var(--content-secondary)",
          tertiary: "var(--content-tertiary)",
        },
        edge: {
          DEFAULT: "var(--edge)",
          strong: "var(--edge-strong)",
        },
      },
      fontFamily: {
        display: ["'Fraunces'", "serif"],
        sans: ["'Inter'", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      maxWidth: {
        prose: "72ch",
      },
      keyframes: {
        blink: {
          "0%, 49%": { opacity: "1" },
          "50%, 100%": { opacity: "0" },
        },
      },
      animation: {
        blink: "blink 1s step-start infinite",
      },
    },
  },
  plugins: [],
};
