/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter Tight"', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: {
          DEFAULT: '#6d28d9',
          foreground: '#f3f4ff',
        },
        surface: {
          DEFAULT: '#0f172a',
          foreground: '#f8fafc',
          muted: '#94a3b8',
        },
      },
      boxShadow: {
        glow: '0 0 52px rgba(109, 40, 217, 0.35)',
      },
      backgroundImage: {
        'grid-light':
          'radial-gradient(circle at 1px 1px, rgba(15, 23, 42, 0.08) 1px, transparent 0)',
        'grid-dark':
          'radial-gradient(circle at 1px 1px, rgba(148, 163, 184, 0.12) 1px, transparent 0)',
      },
    },
  },
  plugins: [],
}
