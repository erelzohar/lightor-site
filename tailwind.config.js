/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        // LT-793: Source Sans 3 (Assistant's Latin twin) carries the Cyrillic Assistant lacks.
        // Quoted: an unquoted name with a word that starts with a digit ("3") is not valid CSS, and the whole stack would be dropped.
        sans: ['Assistant', '"Source Sans 3"', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: {
          DEFAULT: '#000000',
          dark: '#111111',
          light: '#f8f8f8'
        }
      }
    },
  },
  plugins: [],
};