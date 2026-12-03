/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // NEW Botanical-Editorial Palette (Specified)
        cream: '#fcf0e2',           // Warm Parchment Cream - Main Background
        sand: '#f4e5d3',            // Card Surface / Secondary Background
        olive: '#363520',           // Deep Olive - Primary Text / Dark Section
        'olive-muted': '#686949',   // Muted Olive - Botanical Lineart / Accent
        espresso: '#363520',        // Deep Olive (same as olive for consistency)
        border: 'rgba(54, 53, 32, 0.14)', // Subtle borders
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
