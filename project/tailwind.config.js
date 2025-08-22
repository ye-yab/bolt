/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ethiopian: {
          green: '#046A38',
          yellow: '#FCDD09',
          red: '#DA121A',
          blue: '#4A90E2',
          brown: '#8B572A',
        }
      },
      fontFamily: {
        lato: ['Lato', 'sans-serif'],
        abyssinica: ['Abyssinica SIL', 'serif'],
        opendyslexic: ['Comic Sans MS', 'cursive'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
};