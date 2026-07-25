/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ocean: {
          50: '#EAF4FB',
          100: '#CFE7F6',
          300: '#8ECDFF',
          500: '#3A86FF',
          700: '#12588A',
          800: '#0B4F6C',
          900: '#0A3A52',
          950: '#071C2C',
        },
        amber: {
          300: '#F6C48B',
          400: '#F2A65A',
          500: '#E68A3A',
        },
        ink: {
          900: '#10151A',
          700: '#333B44',
          500: '#5B6672',
        },
        cloud: {
          50: '#F7FAFD',
          100: '#F0F6FB',
          200: '#E4EEF7',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      backgroundImage: {
        'ocean-gradient': 'linear-gradient(135deg, #0B4F6C 0%, #12588A 45%, #3A86FF 100%)',
        'sky-gradient': 'linear-gradient(180deg, #EAF4FB 0%, #FFFFFF 100%)',
        'radial-fade': 'radial-gradient(circle at 50% 0%, rgba(58,134,255,0.14), transparent 60%)',
      },
      boxShadow: {
        soft: '0 10px 40px -10px rgba(11, 79, 108, 0.18)',
        card: '0 8px 30px -8px rgba(10, 58, 82, 0.16)',
        glow: '0 0 0 1px rgba(255,255,255,0.4), 0 20px 60px -15px rgba(11,79,108,0.35)',
      },
      borderRadius: {
        xl2: '1.75rem',
        xl3: '2.25rem',
      },
      keyframes: {
        floaty: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        dash: {
          to: { strokeDashoffset: 0 },
        },
      },
      animation: {
        floaty: 'floaty 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
