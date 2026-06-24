/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Mona Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary:   '#2B6CF5',
        'primary-light': '#B1BEFB',
        'bg-blue':  '#D2E2FF',
        'bg-light': '#DCE9FF',
        'dark':     '#00000F',
        'gray-mid': '#4A4A50',
        accent:    '#B1BEFB',
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #DCE9FF 0%, #D2E2FF 40%, #B1BEFB 100%)',
      },
      animation: {
        'fade-up':    'fadeUp 0.7s ease forwards',
        'fade-in':    'fadeIn 0.6s ease forwards',
        'slide-right':'slideRight 0.7s ease forwards',
        'hero-float': 'heroFloat 7s ease-in-out infinite',
      },
      keyframes: {
        fadeUp:    { '0%': { opacity: 0, transform: 'translateY(30px)' },  '100%': { opacity: 1, transform: 'translateY(0)' } },
        fadeIn:    { '0%': { opacity: 0 },                                   '100%': { opacity: 1 } },
        slideRight:{ '0%': { opacity: 0, transform: 'translateX(-30px)' }, '100%': { opacity: 1, transform: 'translateX(0)' } },
        heroFloat: { '0%, 100%': { transform: 'translateY(0)' },            '50%': { transform: 'translateY(-16px)' } },
      },
    },
  },
  plugins: [],
};
