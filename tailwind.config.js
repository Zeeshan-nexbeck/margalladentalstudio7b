/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        teal: {
          50: '#eefaf8',
          100: '#d5f2ee',
          200: '#b0e6e0',
          300: '#7fd4cc',
          400: '#4abab3',
          500: '#2ba0a0',
          600: '#238181',
          700: '#1f6768',
          800: '#1e5355',
          900: '#1d4647',
          DEFAULT: '#2ba0a0',
          dark: '#1e5355',
        },
        ink: '#16302f',
        cream: '#faf8f4',
        sand: '#e7e2d8',
        coral: '#f0704a',
        amber: '#f2a541',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Outfit', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
