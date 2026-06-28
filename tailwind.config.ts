import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Modern ethno palette taken from the Astau brand mark:
        // warm cream/ivory background, deep navy ornament, terracotta wordmark.
        cream: {
          DEFAULT: '#F5EDD8',
          light: '#FAF4E4',
          dark: '#EDE2C4',
        },
        navy: {
          DEFAULT: '#1F2937',
          deep: '#16202C',
          dim: '#3A4554',
        },
        terracotta: {
          DEFAULT: '#D9603B',
          dark: '#C24E2C',
          light: '#E47C5C',
        },
        sand: {
          DEFAULT: '#C9B896',
          dim: '#B6A37D',
        },
      },
      fontFamily: {
        // Thin geometric rounded display in the spirit of the "ASTAU" wordmark.
        display: ['Comfortaa', 'system-ui', 'sans-serif'],
        heading: ['Comfortaa', 'system-ui', 'sans-serif'],
        body: ['Manrope', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        terracotta: '0 0 0 1px rgba(217, 96, 59, 0.35), 0 22px 50px -16px rgba(31, 41, 55, 0.25)',
        glow: '0 0 28px rgba(217, 96, 59, 0.30)',
        soft: '0 18px 45px -18px rgba(31, 41, 55, 0.25)',
        lift: '0 16px 36px -14px rgba(217, 96, 59, 0.30)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        'pulse-soft': {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(217, 96, 59, 0.45)' },
          '50%': { boxShadow: '0 0 22px 6px rgba(217, 96, 59, 0.0)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'pulse-soft': 'pulse-soft 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
