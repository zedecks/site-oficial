/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.{html,js}"],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'tech-blue': '#00c2ff', // Novo Tech Blue Neon do Dogma v0.3.0
        'zedecks-dark': '#0a0f1c', // Novo Abissal do Dogma v0.3.0
        'zedecks-card': '#141824', // Card escuro e sofisticado
      },
      fontFamily: {
        'grotesk': ['"Space Grotesk"', 'sans-serif'],
        'inter': ['"Inter"', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-pattern': "url('/assets/images/grid.svg')", // Placeholder for future
      }
    },
  },
  plugins: [],
}
