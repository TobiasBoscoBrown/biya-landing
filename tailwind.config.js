/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: { DEFAULT: '#2A211C', soft: '#5B5048', muted: '#8A7F76' },
        cream: { DEFAULT: '#FBF6EF', deep: '#F4EBDF' },
        coral: { DEFAULT: '#F2674E', soft: '#F88B72', deep: '#D94E36' },
        amberwarm: '#E9A23B',
      },
      borderRadius: { '4xl': '2.5rem' },
      boxShadow: {
        soft: '0 2px 8px rgba(42,33,28,0.04), 0 12px 32px rgba(42,33,28,0.06)',
        lift: '0 8px 24px rgba(42,33,28,0.08), 0 24px 56px rgba(217,78,54,0.08)',
        glow: '0 0 0 1px rgba(242,103,78,0.18), 0 18px 48px rgba(242,103,78,0.18)',
      },
      keyframes: {
        float: { '0%, 100%': { transform: 'translateY(0px)' }, '50%': { transform: 'translateY(-18px)' } },
        floatSlow: { '0%, 100%': { transform: 'translateY(0px) scale(1)' }, '50%': { transform: 'translateY(22px) scale(1.05)' } },
        gradientShift: { '0%, 100%': { backgroundPosition: '0% 50%' }, '50%': { backgroundPosition: '100% 50%' } },
        shimmer: { '0%': { transform: 'translateX(-120%)' }, '100%': { transform: 'translateX(220%)' } },
      },
      animation: {
        float: 'float 9s ease-in-out infinite',
        'float-slow': 'floatSlow 13s ease-in-out infinite',
        'gradient-shift': 'gradientShift 14s ease infinite',
        shimmer: 'shimmer 2.8s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
