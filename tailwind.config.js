/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'health-green': '#10B981',
        'health-light-green': '#34D399',
        'health-blue': '#3B82F6',
        'health-light-blue': '#60A5FA',
        'health-mint': '#6EE7B7',
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
