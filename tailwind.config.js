/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0F2D5E",
          light: "#1A3C6E",
          dark: "#081D3E",
        },
        gold: {
          DEFAULT: "#E8A020",
          light: "#F0B535",
          dark: "#C8881A",
        },
        milk: {
          DEFAULT: "#F7F3ED",
        },
        slate: {
          DEFAULT: "#607D8B",
        },
        delivered: "#2E7D32",
        failed: "#C62828",
        pending: "#E65100",
      },
    },
  },
  plugins: [],
};