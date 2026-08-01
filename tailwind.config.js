/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#E2603A',
        secondary: '#C04B2A',
        accent: '#F4845F',
        'bg-dark': '#1A0F0A',
        'bg-light': '#FDF6F2',
        'surface-dark': '#231510',
        'surface-light': '#FFFFFF',
      },
      fontFamily: {
        display: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'grad-primary': 'linear-gradient(135deg, #E2603A 0%, #C04B2A 55%, #F4845F 100%)',
        'grad-radial': 'radial-gradient(circle at 50% 0%, rgba(226,96,58,0.25), transparent 60%)',
      },
      boxShadow: {
        glow: '0 0 40px rgba(226,96,58,0.30)',
        glass: '0 8px 32px rgba(26,15,10,0.25)',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        blob: {
          '0%,100%': { transform: 'translate(0,0) scale(1)' },
          '33%': { transform: 'translate(30px,-40px) scale(1.1)' },
          '66%': { transform: 'translate(-20px,20px) scale(0.95)' },
        },
        'fade-up': {
          '0%': { opacity: 0, transform: 'translateY(24px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        blob: 'blob 12s ease-in-out infinite',
        'fade-up': 'fade-up 0.6s ease-out forwards',
      },
    },
  },
  plugins: [],
}
