/** @type {import('tailwindcss').Config} */
// Tokens derivados do logo do Sítio Fazenda Nova Canaã (preto, açaí, dourado).
// Estrutura herdada do design system do Encontralar (design.md).
module.exports = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        noite: { DEFAULT: "#0B0710", 800: "#16101C", 700: "#221A2A" },
        acai: {
          950: "#1A0024",
          900: "#3B0142",
          800: "#4C0763",
          700: "#5E0A84",
          600: "#7E0CA8",
          200: "#E4CCF0",
          100: "#F3E8F9",
          50: "#FAF5FC",
        },
        ouro: {
          100: "#FFF6D6",
          300: "#FEE797",
          400: "#FBCF48",
          500: "#EFB231",
          600: "#DBA540",
          700: "#9A6A0C",
        },
        creme: "#FBF8F2",
        tinta: "#1A1320",
        cinza: "#5E5566",
        linha: "#ECE6EE",
        mata: { DEFAULT: "#2D6A4F", 100: "#E6F4EA" },
        alerta: "#B3261E",
      },
      fontFamily: {
        sans: ["Hanken Grotesk", "-apple-system", "Segoe UI", "sans-serif"],
        heading: ["Manrope", "sans-serif"],
        marca: ["Playfair Display", "Georgia", "serif"],
      },
      borderRadius: {
        pill: "999px",
      },
    },
  },
  plugins: [],
};
