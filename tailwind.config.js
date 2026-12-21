/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        pacifico: ['Pacifico', 'cursive'],
      },
      colors: {
        espresso: {
          950: '#14110F',
          900: '#1B1714',
          850: '#221D19',
          800: '#2B241F',
        },
        sand: {
          25: '#FAF7F2',
          50: '#F5F0E8',
          100: '#ECE4D8',
          200: '#DFD4C3',
        },
        olive: {
          300: '#B5C29E',
          400: '#94A678',
          500: '#6E7F53',
          600: '#55633F',
          700: '#3F4A2E',
        },
      },
      keyframes: {
        'gradient-x': {
          '0%, 100%': {
            'background-size': '200% 200%',
            'background-position': 'left center',
          },
          '50%': {
            'background-size': '200% 200%',
            'background-position': 'right center',
          },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
      animation: {
        'gradient-x': 'gradient-x 6s ease infinite',
        float: 'float 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
