/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FBF9F6',
          100: '#F4F1EA',
          200: '#EAE5DA',
        },
        charcoal: {
          300: '#B7B3AE',
          400: '#8A8694',
          500: '#6B6773',
          600: '#4F4B58',
          700: '#3B3844',
          800: '#2C2933',
          900: '#1E1B26',
        },
        lavender: {
          50: '#F6F4FA',
          100: '#ECE8F5',
          200: '#DCD5EC',
          300: '#C3B7DE',
          400: '#A793C9',
          500: '#8F76B4',
          600: '#7A5F9E',
          700: '#5F4A7D',
        },
        sand: {
          200: '#EFE7D8',
          300: '#E3D5BC',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
