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
          dark: '#0f0f0f', // Deeper Black for premium feel
          light: '#fafaf9', // stone-50 (Main light)
          soft: '#f5f5f4', // stone-100 (Secondary light)
          medium: '#a8a29e', // stone-400
          text: '#44403c', // stone-700
          accent: '#D4AF37', // Metallic Gold (Rich)
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['"Inter"', 'sans-serif'],
      },
      container: {
        center: true,
        padding: '2rem',
        screens: {
          '2xl': '1400px',
        },
      }
    },
  },
  plugins: [],
}
