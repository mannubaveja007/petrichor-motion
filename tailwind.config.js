/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        long: ['Long', 'sans-serif'],
        round: ['Round', 'sans-serif'],
      }
    },
  },
  plugins: [],
}