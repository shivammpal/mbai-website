/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary': '#4a7c59',     // Medium forest green for main backgrounds and borders
        'secondary': '#2d5a2a',   // Dark green for text and hovers
        'accent': '#d4a574',      // Tan for highlights and buttons
        'neutral': '#f5f5f0',     // Cream/off-white for body and cards
        'warm': '#b5895b',        // Warm orange-brown for CTAs and accents
        'light-gray': '#e8e8e8',  // Light neutral for secondary text
        'dark-gray': '#3a4a3a',   // Dark green-gray for borders and UI elements
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'), // Add this line
  ],
}