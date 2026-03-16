/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#fdfaf5',
          100: '#f9f2e7',
          200: '#f2e4cc',
          300: '#e8d0a9',
          400: '#dab97f',
          500: '#cda05a',
        },
        sage: {
          50: '#f4f7f2',
          100: '#e5ede1',
          200: '#c8d9c0',
          300: '#a2be95',
          400: '#789f69',
          500: '#5a8249',
          600: '#466638',
          700: '#37502c',
          800: '#2c4024',
          900: '#24341e',
        },
        stone: {
          50: '#fafaf9',
          100: '#f5f4f1',
          200: '#e8e5df',
          300: '#d4cfc5',
          400: '#b8b0a2',
          500: '#9a9082',
          600: '#7d7266',
          700: '#655c52',
          800: '#524b43',
          900: '#3d3830',
          950: '#1e1b17',
        },
        terracotta: {
          50: '#fdf5f0',
          100: '#fae8dd',
          200: '#f4cdb5',
          300: '#ecaa84',
          400: '#e07f4d',
          500: '#d4612a',
          600: '#c04d1f',
          700: '#9f3c1b',
          800: '#81321c',
          900: '#6a2c1a',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        '5xl': ['3rem', { lineHeight: '1.15' }],
        '6xl': ['3.75rem', { lineHeight: '1.1' }],
        '7xl': ['4.5rem', { lineHeight: '1.05' }],
      },
      spacing: {
        18: '4.5rem',
        22: '5.5rem',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'fade-up': 'fadeUp 0.7s ease-out forwards',
        'slide-in': 'slideIn 0.4s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideIn: {
          '0%': { opacity: '0', transform: 'translateX(-16px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
      },
      boxShadow: {
        soft: '0 2px 20px rgba(0,0,0,0.06)',
        card: '0 4px 32px rgba(0,0,0,0.08)',
        lifted: '0 8px 48px rgba(0,0,0,0.12)',
      },
    },
  },
  plugins: [],
};
