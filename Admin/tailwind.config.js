/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#5C3A21',
        secondary: '#8B5E3C',
        accent: '#C8A27C',
        highlight: '#EAD7C5',
        background: '#F7F3EF',
        surface: '#FFFFFF',
        textPrimary: '#2B2B2B',
        textSecondary: '#6B5E55',
        success: '#3E7C59',
        error: '#B23A3A',
        border: '#E5DED6',
      },
      fontFamily: {
        heading: ['Playfair Display', 'serif'],
        body: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        'xl': '0.75rem',
      },
      boxShadow: {
        'md': '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
        'lg': '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
      },
    },
  },
  plugins: [],
}
