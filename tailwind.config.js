/** @type {import('tailwindcss').Config} */
module.exports = {
  // Tailwind przeszukuje te pliki i generuje CSS tylko dla klas, których naprawdę używasz.
  content: ['./*.html', './en/*.html', './js/*.js'],
  theme: {
      extend: {
          colors: {
              background: '#fafafa',
              textMain: '#111827',
              textMuted: '#4b5563',
              accent: '#7c3aed',
              btnDark: '#ffffff',
              borderDark: '#111827'
          },
          fontFamily: {
              sans: ['"Cascadia Code"', 'monospace'],
              display: ['"Cascadia Code"', 'monospace'],
          }
      }
  }
};
