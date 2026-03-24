/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        gold: { DEFAULT: '#D4AF37', light: '#E8CA60', dark: '#A88820' },
        hushh: {
          bg: '#F5F4F0',
          card: '#EDECE8',
          dark: '#14202E',
          darker: '#0a1118',
          text: '#1a1a1a',
          muted: '#6b7280',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
