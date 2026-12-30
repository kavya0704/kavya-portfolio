/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './data/**/*.{js,ts,jsx,tsx}',
    './styles/**/*.{css,scss}'
  ],
  theme: {
    extend: {
      colors: {
        obsidian: '#080607',
        surface: '#110a0b',
        card: '#140c0e',
        ink: '#f5f2ed',
        muted: '#b5a8a7',
        dim: '#8c7e7e',
        crimson: {
          DEFAULT: '#dc2626',
          bright: '#ef4444',
          coral: '#f05245',
          text: '#f87171',
          deep: '#7f1d1d'
        }
      },
      fontFamily: {
        display: ['"Anton"', 'Impact', '"Arial Narrow"', 'sans-serif'],
        script: ['"Caveat"', 'cursive'],
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace']
      }
    }
  },
  plugins: []
};
