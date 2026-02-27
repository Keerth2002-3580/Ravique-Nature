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
        forest: {
          DEFAULT: '#0F2F26',
          dark: '#0A261E',
          light: '#1A3A32',
        },
        emerald: {
          DEFAULT: '#0A4F46',
          light: '#0F6B5E',
          dark: '#084039',
        },
        sage: {
          DEFAULT: '#A8CBB7',
          light: '#C5DDD0',
          dark: '#8BB5A1',
        },
        gold: {
          DEFAULT: '#C9A14A',
          light: '#D9BC85',
          dark: '#0F2F26',
        },
        background: {
          DEFAULT: '#F5F5F0',
          card: '#FFFFFF',
          dark: '#0F2F26',
          'dark-card': '#1A3A32',
        },
        text: {
          primary: '#1A1A1A',
          muted: '#667085',
          'dark-primary': '#F4F7FA',
          'dark-muted': '#9FB3C8',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      boxShadow: {
        'soft': '0 2px 8px rgba(11, 47, 36, 0.06)',
        'soft-md': '0 4px 16px rgba(11, 47, 36, 0.08)',
        'soft-lg': '0 8px 24px rgba(11, 47, 36, 0.1)',
        'soft-xl': '0 12px 32px rgba(11, 47, 36, 0.12)',
        'dark-card': '0 8px 30px rgba(0, 0, 0, 0.4)',
      },
    },
  },
  plugins: [],
}
