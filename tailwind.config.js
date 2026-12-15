/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FAF6F0',
        linen: '#F3ECE1',
        sand: '#E6DDD0',
        espresso: '#2C221E',
        mocha: '#5A4A42',
        muted: '#7A6B63',
        terracotta: {
          DEFAULT: '#B85C38',
          dark: '#964626',
          light: '#D98664',
        },
        sage: {
          DEFAULT: '#5F6F52',
          light: '#8A9A7B',
          soft: '#EEF1EB',
        },
        champagne: '#C89D54',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        editorial: '0 12px 40px -12px rgba(44, 34, 30, 0.08)',
        card: '0 4px 24px -6px rgba(44, 34, 30, 0.06)',
      },
      borderRadius: {
        editorial: '1rem',
      },
    },
  },
  plugins: [],
};
