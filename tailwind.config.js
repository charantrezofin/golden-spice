/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        gold: '#D99A21',
        turmeric: '#F4B63F',
        cream: '#FFF7E8',
        brown: '#4B2E1F',
        forest: '#3F6B3A',
        charcoal: '#1F1F1F',
      },
      fontFamily: {
        display: ['"Fraunces"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Inter"', '"Manrope"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 40px -15px rgba(75, 46, 31, 0.25)',
        card: '0 20px 60px -20px rgba(75, 46, 31, 0.3)',
      },
      backgroundImage: {
        'gold-gradient':
          'linear-gradient(135deg, #F4B63F 0%, #D99A21 60%, #B57A12 100%)',
        'cream-gradient':
          'linear-gradient(180deg, #FFF7E8 0%, #FBE9C2 100%)',
      },
      animation: {
        'fade-up': 'fadeUp 0.7s ease-out both',
        'fade-in': 'fadeIn 0.6s ease-out both',
        float: 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};
