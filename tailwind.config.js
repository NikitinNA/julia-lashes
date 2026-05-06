/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        'deep-purple': '#24102F',
        'violet-accent': '#8B3DFF',
        lavender: '#C8A2FF',
        milk: '#F8F4FA',
        graphite: '#24212A',
        'soft-pink': '#E9B8D8',
        pearl: '#FFFDFE',
      },
      fontFamily: {
        display: ['Cormorant Garamond', 'Georgia', 'serif'],
        body: ['Manrope', 'Inter', 'Arial', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 18px 60px rgba(36, 16, 47, 0.12)',
        glow: '0 24px 80px rgba(139, 61, 255, 0.18)',
      },
    },
  },
  plugins: [],
};
