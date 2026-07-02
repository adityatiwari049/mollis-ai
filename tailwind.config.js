/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bgDeep: '#FDFDF9',
        cardNavy: '#FFFFFF',
        glassNavy: 'rgba(253, 253, 249, 0.92)',
        glassBorder: 'rgba(38, 42, 34, 0.08)',
        accentBlue: '#7c3aed',
        accentBlueLight: '#6d28d9',
        accentPurple: '#5b21b6',
        accentCyan: '#8b5cf6',
        textLight: '#4A4E44',
        darkText: '#252820',
        bodyText: '#6B6F64',
      },
      fontFamily: {
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
        display: ['Fraunces', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}
