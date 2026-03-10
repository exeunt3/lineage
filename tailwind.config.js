/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'midnight': '#0a0b14',
        'cybernetics': '#3b82f6',
        'process': '#f59e0b',
        'media': '#a855f7',
        'posthuman': '#22c55e',
        'governance': '#f97316',
        'art': '#ec4899',
        'core': '#e2e8f0',
        'downstream': '#94a3b8',
      },
      fontFamily: {
        'serif': ['Georgia', 'Cambria', 'Times New Roman', 'serif'],
        'mono': ['JetBrains Mono', 'Fira Code', 'Menlo', 'monospace'],
      },
    },
  },
  plugins: [],
}
