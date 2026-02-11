export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          red: '#C8342E', // TBK Red
          beige: '#FFF8F0', // Warm Beige
          dark: '#2C1810', // Dark Brown
          gold: '#F4B942', // TBK Gold
        }
      },
      fontFamily: {
        serif: ['Merriweather', 'serif'],
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
