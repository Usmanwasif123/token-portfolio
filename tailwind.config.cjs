/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        page: "#0b0b0b",         // page background
        card: "#0f1112",         // card background
        cardBorder: "#1f2326",   // card border
        panel: "#121314",        // inner panel
        accent: "#2DD4BF",       // donut / legend
        accent2: "#06B6D4",
        accent3: "#8B5CF6",
        btnGreen: "#39d353",
        grayText: "#9AA0A6",
        subtle: "#181A1B",
        success: "#16A34A",
        danger: "#EF4444"
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui']
      },
      borderRadius: {
        '2xl-lg': '18px'
      }
    },
  },
  plugins: [],
}
