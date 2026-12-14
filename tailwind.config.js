export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: { extend: {
    colors: { carvao: '#171916', verde: '#263A32', champagne: '#D5C5A3', ouro: '#A17B45', marfim: '#E9E0CE', bordo: '#70483C' },
    fontFamily: {
      disp: ['"Bodoni Moda"', 'Didot', 'Georgia', 'serif'],
      body: ['"Libre Baskerville"', 'Baskerville', 'Georgia', 'serif'],
      mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
    },
  } },
};
