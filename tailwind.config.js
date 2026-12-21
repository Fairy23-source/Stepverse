/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        display: ['"Nunito"', 'system-ui', 'sans-serif'],
      },
      colors: {
        sv: {
          blue: '#A7D8FF',
          lavender: '#CBB8FF',
          mint: '#9BE8D8',
          pink: '#FFB5D0',
          cream: '#FAFBFD',
          ink: '#1A2138',
        },
      },
      boxShadow: {
        soft: '0 10px 30px -10px rgba(38, 57, 94, 0.10)',
        glow: '0 12px 32px -8px rgba(155, 130, 243, 0.30)',
      },
    },
  },
  plugins: [],
};