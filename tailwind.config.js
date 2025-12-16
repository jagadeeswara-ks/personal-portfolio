/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        display: ['Inter', 'system-ui', 'sans-serif'], // Added display font
      },
      colors: {
        cream: '#fdfbf7',
        'accent-yellow': '#FDE047',
        'deep-blue': '#1e293b',
        'brand-blue': '#4f46e5',
        'brand-purple': '#7c3aed',
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #1e293b 0%, #312e81 100%)',
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
