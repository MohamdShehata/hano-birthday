/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        blush: {
          50: '#fff7f9',
          100: '#ffeef3',
          200: '#fdd9e3',
          300: '#fbbccf',
          400: '#f69bb5',
          500: '#ec7a9c',
          600: '#d95f84',
          700: '#b8466b',
          800: '#8f3654',
          900: '#6b2a40',
        },
        champagne: {
          100: '#fbf3ea',
          200: '#f5e6d3',
          300: '#ecd5b8',
          400: '#dcbf98',
          500: '#c9a274',
        },
      },
      fontFamily: {
        script: ['"Great Vibes"', 'cursive'],
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Poppins', 'system-ui', 'sans-serif'],
        signature: ['Allura', 'cursive'],
      },
      boxShadow: {
        soft: '0 20px 60px -20px rgba(217, 95, 132, 0.35)',
        letter: '0 30px 80px -25px rgba(184, 70, 107, 0.45), 0 0 0 1px rgba(236, 122, 156, 0.12)',
      },
    },
  },
  plugins: [],
};
