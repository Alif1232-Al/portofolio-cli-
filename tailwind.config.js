const defaultTheme = require('tailwindcss/defaultTheme');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-fira-sans)", ...defaultTheme.fontFamily.sans],
        mono: ["var(--font-jetbrains-mono)", ...defaultTheme.fontFamily.mono],
        "headline-md": ["var(--font-fira-sans)", ...defaultTheme.fontFamily.sans],
        "code-sm": ["var(--font-jetbrains-mono)", ...defaultTheme.fontFamily.mono],
        "body-md": ["var(--font-fira-sans)", ...defaultTheme.fontFamily.sans],
      },
      fontSize: {
        "headline-md": ["1.25rem", { lineHeight: "1.75rem", fontWeight: "600" }],
        "code-sm": ["0.75rem", { lineHeight: "1rem", fontWeight: "500" }],
        "body-md": ["0.875rem", { lineHeight: "1.25rem" }],
      },
      maxWidth: {
        "container-max": "1200px",
      },
      colors: {
        surface: "#131313",
        "surface-container": "#1a1a1a",
        "surface-container-high": "#222222",
        "surface-container-lowest": "#0e0e0e",
        "surface-variant": "#2a2a2a",
        background: "#131313",
        primary: "#dbfcff",
        "primary-container": "#0ea5e9",
        "primary-fixed-dim": "#67e8f9",
        "on-surface": "#e5e2e1",
        "on-surface-variant": "#9ca3af",
        "on-primary": "#0a0a0a",
        "secondary-fixed-dim": "#34d399",
        "outline-variant": "#3b494b",
        error: "#ef4444",
      },
    },
  },
  plugins: [],
};
