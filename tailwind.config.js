/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        taskoo: {
          navy: '#0A1D37',
          'navy-mid': '#132B4C',
          blue: '#0284C7',
          sky: '#0EA5E9',
          orange: '#F97316',
          'orange-hover': '#EA580C',
          ink: '#0F172A',
          muted: '#475569',
          surface: '#F8FAFC',
          border: '#E2E8F0',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', '"Noto Sans Devanagari"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', '"Noto Sans Devanagari"', 'system-ui', 'sans-serif'],
        mono: ['Manrope', '"Noto Sans Devanagari"', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px 0 rgba(10, 29, 55, 0.06), 0 1px 2px -1px rgba(10, 29, 55, 0.04)',
        elevated: '0 12px 32px -8px rgba(10, 29, 55, 0.12), 0 4px 12px -4px rgba(10, 29, 55, 0.06)',
      },
    },
  },
  plugins: [],
};
