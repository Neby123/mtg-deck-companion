/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#0c0f15',
        slatecard: '#141923',
        panel: '#1b2230',
        gold: {
          400: '#e2bd6b',
          500: '#c9a14a',
          600: '#a37e2e',
        },
        mana: {
          W: '#f4e9c7',
          U: '#4b9ce2',
          B: '#9e8bb8',
          R: '#e0644a',
          G: '#5ab374',
          C: '#9da7b4',
        },
      },
      fontFamily: {
        display: ['"Palatino Linotype"', '"Book Antiqua"', 'Georgia', 'serif'],
        sans: ['ui-sans-serif', 'system-ui', '-apple-system', '"Segoe UI"', 'Roboto', 'sans-serif'],
        mono: ['ui-monospace', '"Cascadia Mono"', '"SFMono-Regular"', 'Consolas', 'monospace'],
      },
    },
  },
  plugins: [],
};
