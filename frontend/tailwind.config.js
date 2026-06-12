/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#006c49",
        "primary-container": "#10b981",
        "on-primary": "#ffffff",
        "on-primary-container": "#00422b",
        surface: "#f8f9ff",
        "on-surface": "#0b1c30",
        "surface-variant": "#d3e4fe",
        "on-surface-variant": "#3c4a42",
        "surface-container": "#e5eeff",
        "surface-container-lowest": "#ffffff",
        outline: "#6c7a71",
        "outline-variant": "#bbcabf",
        error: "#ba1a1a",
        background: "#f8f9ff",
        "on-background": "#0b1c30",
      }
    },
  },
  plugins: [],
}