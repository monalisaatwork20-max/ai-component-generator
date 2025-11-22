/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class", // ✅ important, not 'media'
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
