/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Warm Editorial Palette
        cream: '#F8F5F0',           // Canvas background
        sand: '#F1ECE3',            // Card surface
        olive: '#6E725A',           // Sage band/accent
        espresso: '#1E1E1A',        // Deep primary
        border: '#E3DDD3',          // Subtle borders
        // Legacy colors (keep for compatibility)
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
        serif: ['Playfair Display', 'Lora', 'serif'],  // Editorial headings
        sans: ['Plus Jakarta Sans', 'sans-serif'],      // Clean UI
        reading: ['Lora', 'serif'],                     // Article content
      },
    },
  },
  plugins: [],
}
