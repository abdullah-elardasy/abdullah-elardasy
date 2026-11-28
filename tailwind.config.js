/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: '#FAF8F5',
        ivory: '#FFFFFF',
        mist: '#F2EFE9',
        sage: {
          DEFAULT: '#84A59D',
          dark: '#6B8E86',
        },
        rose: '#F28482',
        peach: '#F5CAC3',
        charcoal: '#2B2D2F',
        slate: '#6C757D',
      },
      fontFamily: {
        serif: ['Lora', 'serif'],
        sans: ['Plus Jakarta Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
