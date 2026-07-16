/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#f0f5f2',
          100: '#dce9e3',
          200: '#bcd3c8',
          300: '#8fb3a5',
          400: '#5d8a78',
          500: '#3d6d5b',
          600: '#2a5645',
          700: '#1e4536',
          800: '#1a3c2e',
          900: '#143025',
          950: '#0a1d15',
        },
        charcoal: {
          50: '#f7f7f7',
          100: '#ededed',
          200: '#d6d6d6',
          300: '#b3b3b3',
          400: '#8a8a8a',
          500: '#6d6d6d',
          600: '#565656',
          700: '#454545',
          800: '#2e2e2e',
          900: '#1e1e1e',
          950: '#121212',
        },
        gold: {
          50: '#fdf9ed',
          100: '#f9efce',
          200: '#f3dd98',
          300: '#ecc562',
          400: '#e6ad35',
          500: '#d4901e',
          600: '#b87014',
          700: '#935214',
          800: '#7a4217',
          900: '#683817',
          950: '#3c1e0a',
        },
      },
      fontFamily: {
        sans: ['Manrope', 'system-ui', 'sans-serif'],
        display: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      boxShadow: {
        'soft': '0 2px 20px -4px rgba(0,0,0,0.08)',
        'soft-lg': '0 8px 40px -8px rgba(0,0,0,0.12)',
        'gold': '0 4px 24px -6px rgba(212, 144, 30, 0.35)',
        'forest': '0 8px 40px -12px rgba(26, 60, 46, 0.35)',
      },
      animation: {
        'fade-in': 'fadeIn 0.7s ease-out forwards',
        'fade-up': 'fadeUp 0.7s ease-out forwards',
        'fade-down': 'fadeDown 0.7s ease-out forwards',
        'scale-in': 'scaleIn 0.5s ease-out forwards',
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 3s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeDown: {
          '0%': { opacity: '0', transform: 'translateY(-20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
      },
    },
  },
  plugins: [],
};
