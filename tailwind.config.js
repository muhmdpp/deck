/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        wm: {
          black: '#0A0A0A',
          surface: '#141414',
          white: '#FFFFFF',
          muted: '#888888',
          purple: '#6B21D4',
          accent: '#9B59F5',
          lime: '#A8E63D',
          light: '#F5F5F5',
        }
      },
      fontFamily: {
        display: ['var(--font-bebas-neue)', 'sans-serif'],
        body: ['var(--font-dm-sans)', 'sans-serif'],
        mono: ['var(--font-dm-mono)', 'monospace'],
      }
    },
  },
  plugins: [],
};
