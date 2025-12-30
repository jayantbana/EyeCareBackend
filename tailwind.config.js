/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        charcoal: {
          900: '#1A1A1A',
          800: '#2D2D2D',
          700: '#3E3E3E',
          600: '#4A4A4A',
        },
        gold: {
          500: '#C5A572',
          600: '#B8935E',
          700: '#A17F4D',
        },
        bronze: {
          500: '#CD7F32',
          600: '#B87333',
        },
        burgundy: {
          500: '#722F37',
          600: '#5C252C',
        },
        white: '#FFFFFF',
        cream: '#F8F8F8',
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
