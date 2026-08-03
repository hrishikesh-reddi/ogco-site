/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#101010',
        'ink-soft': '#1e1e1e',
        paper: '#ffffff',
        gray: {
          25: '#fcfcfa',
          50: '#f8f7f4',
          75: '#f4f3f0',
          100: '#f1f0ec',
          200: '#e5e4e2',
          300: '#d0c9c3',
          400: '#9b9895',
          500: '#7f7c79',
          600: '#686562',
          700: '#54514f',
          800: '#444240',
          900: '#333132',
        },
        // O&G brand — carried over from the company profile deck
        blue: '#0047ff',
        sky: '#00b0ff',
        teal: '#17b8a6',
        orange: '#ff4500',
        lime: '#c4d600',
        cream: '#fffacd',
        powder: '#c5d3e8',
      },
      fontFamily: {
        // Closest open-source stand-ins for Browserbase's licensed GT Planar /
        // GT Standard Mono. See README before swapping in the real families.
        sans: ['"Schibsted Grotesk"', 'system-ui', 'Arial', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      maxWidth: {
        shell: '1360px',
      },
      letterSpacing: {
        tightest: '-0.035em',
      },
    },
  },
  plugins: [],
}
