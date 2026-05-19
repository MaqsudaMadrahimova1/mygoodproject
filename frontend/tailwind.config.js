/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50:  '#fdf8f0',
          100: '#faefd9',
          200: '#f3d9a8',
          300: '#ebbe6e',
          400: '#e09e3a',
          500: '#c8821e',
          600: '#a86416',
          700: '#864c14',
          800: '#6d3c16',
          900: '#5a3215',
        },
        sand: {
          50:  '#faf8f5',
          100: '#f4f0e8',
          200: '#e8dfd0',
          300: '#d8c9b0',
          400: '#c4ae8a',
          500: '#b09468',
          600: '#9a7c52',
          700: '#7e6342',
          800: '#685138',
          900: '#564431',
        }
      },
      fontFamily: {
        display: ['Playfair Display', 'Georgia', 'serif'],
        body:    ['DM Sans', 'system-ui', 'sans-serif'],
        mono:    ['JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      boxShadow: {
        'warm':    '0 4px 24px rgba(168, 100, 22, 0.12)',
        'warm-lg': '0 8px 48px rgba(168, 100, 22, 0.18)',
        'card':    '0 2px 16px rgba(0,0,0,0.08)',
      },
      animation: {
        'fade-up':   'fadeUp 0.5s ease forwards',
        'fade-in':   'fadeIn 0.4s ease forwards',
        'slide-in':  'slideIn 0.3s ease forwards',
      },
      keyframes: {
        fadeUp:  { from: { opacity: 0, transform: 'translateY(20px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
        fadeIn:  { from: { opacity: 0 }, to: { opacity: 1 } },
        slideIn: { from: { transform: 'translateX(-100%)' }, to: { transform: 'translateX(0)' } },
      }
    }
  },
  plugins: []
}
