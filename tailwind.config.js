const { heroui } = require("@heroui/react");

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}" // <--- CRITICAL LINE
  ],
  theme: {
    extend: {},
  },
  darkMode: "class",
  plugins: [heroui({
    defaultTheme: "dark", // Force the "Midnight" look
  })],
};
