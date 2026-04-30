/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#0F766E',
        secondary: '#14B8A6',
        accent: '#F59E0B',
        appbg: '#F8FAFC',
        cardbg: '#FFFFFF',
        ink: '#0F172A',
        muted: '#64748B'
      },
      fontFamily: {
        sans: ['Inter', 'Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        soft: '0 18px 45px rgba(15, 23, 42, 0.08)',
        glow: '0 22px 60px rgba(20, 184, 166, 0.18)'
      }
    }
  },
  plugins: []
};
