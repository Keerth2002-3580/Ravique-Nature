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
          DEFAULT: '#0B2F24',
          dark: '#0A261E',
          light: '#0F3D2E',
        },
        emerald: {
          DEFAULT: '#1F7A5C',
          light: '#2A9573',
          dark: '#186B4F',
        },
        sage: {
          DEFAULT: '#A8CBB7',
          light: '#C5DDD0',
          dark: '#8BB5A1',
        },
        gold: {
          DEFAULT: '#C8A96A',
          light: '#D9BC85',
          dark: '#B39555',
        },
        background: {
          DEFAULT: '#F6F7F4',
          card: '#FFFFFF',
          dark: '#071A14',
          'dark-card': '#0C241C',
        },
        text: {
          primary: '#0F172A',
          muted: '#667085',
          'dark-primary': '#F6F7F4',
          'dark-muted': '#A8CBB7',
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
      },
    },
  },
  plugins: [],
}
