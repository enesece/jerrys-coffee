/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        bambola: ["Bambola", "cursive"],
      },
      colors: {
        "jerrys-teal": "#00474b",
        "jerrys-cream": "#f9f5f0",
      },
    },
  },
  plugins: [],
};
