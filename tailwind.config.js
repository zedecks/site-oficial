/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.{html,js}"],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'tech-blue': '#005CE6', // Azul principal ligeiramente mais refinado e vibrante
        'zedecks-dark': '#0B0D14', // Um preto/abissal com toque azulado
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
