/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          orange: '#FF5700',
          orangeDark: '#E04D00',
          card: '#181818',
          surface: '#121212',
          bg: '#0A0A0C',
        }
      }
    },
  },
  plugins: [],
}