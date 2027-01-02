/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        plum: {
          50: '#f7f4f9',
          100: '#ede6f3',
          200: '#d9cbe6',
          300: '#bfa4d6',
          400: '#9d78bc',
          500: '#6b4c84',
          600: '#5a3d72',
          700: '#4b3161',
          800: '#3b254d',
          900: '#2c1b3a',
          DEFAULT: '#6b4c84',
          dark: '#3b254d',
        },
        charcoal: '#211c24',
        ivory: '#f5eff0',
        surface: '#ede4e5',
        linen: '#dcd0d2',
        berry: '#c44d5c',
        champagne: '#b88b3b',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Outfit', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
