/** @type {import('tailwindcss').Config} */

// As cores vêm de variáveis CSS geradas em src/config/tema.ts a partir de CORES (src/config/igreja.ts).
const tons = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900]
const paleta = (nome) => Object.fromEntries(tons.map((t) => [t, `rgb(var(--cor-${nome}-${t}) / <alpha-value>)`]))

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: paleta('primaria'),
        destaque: paleta('destaque'),
      },
    },
  },
  plugins: [],
}
