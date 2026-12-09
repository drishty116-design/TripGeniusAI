/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: {
          50: '#eef4ff',
          100: '#dfe9ff',
          200: '#c5d6ff',
          300: '#a2baff',
          400: '#7d94fb',
          500: '#5e6ef3',
          600: '#4a4ee0',
          700: '#3e3ec4',
          800: '#34369e',
          900: '#2e327d',
        },
        accent: {
          50: '#f4f1ff',
          100: '#e9e3ff',
          200: '#d5c9ff',
          300: '#b7a2ff',
          400: '#9573ff',
          500: '#7c4dff',
          600: '#6d2fff',
          700: '#5e1fe0',
          800: '#4e1bb8',
          900: '#411a95',
        },
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out both',
        float: 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
    },
  },
  plugins: [],
};
