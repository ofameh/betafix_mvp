/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    screens: {
      'xs': '475px',
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
      '2xl': '1536px',
    },
    extend: {
      colors: {
        primary: {
          black: '#000000',
          white: '#FFFFFF',
        },
        grey: {
          50: '#FAFAFA',
          100: '#F5F5F5',
          200: '#EEEEEE',
          300: '#E0E0E0',
          400: '#BDBDBD',
          500: '#9E9E9E',
          600: '#757575',
          700: '#616161',
          800: '#424242',
          900: '#212121',
        },
        gray: {
          50: '#FAFAFA',
          100: '#F5F5F5',
          200: '#EEEEEE',
          300: '#E0E0E0',
          400: '#BDBDBD',
          500: '#9E9E9E',
          600: '#757575',
          700: '#616161',
          800: '#424242',
          900: '#212121',
        }
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
                  fontSize: {
              'xs': ['0.7rem', { lineHeight: '0.95rem' }],
              'sm': ['0.8rem', { lineHeight: '1.2rem' }],
              'base': ['0.9rem', { lineHeight: '1.4rem' }],
              'lg': ['1rem', { lineHeight: '1.6rem' }],
              'xl': ['1.1rem', { lineHeight: '1.6rem' }],
              '2xl': ['1.3rem', { lineHeight: '1.8rem' }],
              '3xl': ['1.6rem', { lineHeight: '2rem' }],
              '4xl': ['1.9rem', { lineHeight: '2.2rem' }],
              '5xl': ['2.5rem', { lineHeight: '1' }],
              '6xl': ['3rem', { lineHeight: '1' }],
              '7xl': ['3.5rem', { lineHeight: '1' }],
              '8xl': ['4.5rem', { lineHeight: '1' }],
              '9xl': ['6rem', { lineHeight: '1' }],
            },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
