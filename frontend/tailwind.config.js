/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f4f6ff",
          100: "#e7ecff",
          200: "#ccd8ff",
          300: "#a3b8ff",
          400: "#7b93ff",
          500: "#566fff",
          600: "#3f54f5",
          700: "#3343db",
          800: "#2c39b1",
          900: "#293687"
        }
      }
    },
  },
  plugins: [],
};
