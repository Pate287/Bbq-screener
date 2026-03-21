/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'smoke': '#1a1a1a',
        'ember': '#d4722e',
      },
    },
  },
  plugins: [],
}
