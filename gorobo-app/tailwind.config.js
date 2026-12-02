/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        blinkit: {
          green: '#0c831f',
          lightGreen: '#f0f9f1',
          yellow: '#f8cb46',
          darkYellow: '#e5b830',
        },
        zepto: {
          purple: '#7c3aed',
          pink: '#ff3269',
          lightPurple: '#f5f3ff',
        },
        instant: {
          primary: '#0c831f',
          accent: '#ffc83b',
          dark: '#111827',
          surface: '#1f2937',
        }
      },
      fontFamily: {
        sans: ['system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      }
    },
  },
  plugins: [],
}

