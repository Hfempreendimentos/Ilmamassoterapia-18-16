/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#f4c8af',
        'primary-dark': '#e9b79b',
        'text-primary': '#2b2b2b',
        'text-secondary': '#6b6b6b',
        'bg-light': '#fffaf7',
      },
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif'],
        'inter': ['Inter', 'sans-serif'],
        'titulos': ['TitulosCustom', 'Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
};