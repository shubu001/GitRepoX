/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#070809',
          950: '#050607',
          900: '#0b0d0f',
          800: '#111417',
          700: '#181c20',
          600: '#232930',
        },
        neon: { DEFAULT: '#C5FF45', soft: '#E3FFA3', deep: '#86C114' },
        volt: { DEFAULT: '#315BFF', soft: '#7C9BFF', deep: '#1E3BC4' },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'ui-serif', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      keyframes: {
        floatSlow: {
          '0%,100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-10px) rotate(0.6deg)' },
        },
        floatMascot: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        spinSlow: { to: { transform: 'rotate(360deg)' } },
        spinRev: { to: { transform: 'rotate(-360deg)' } },
        pulseGlow: { '0%,100%': { opacity: '0.55' }, '50%': { opacity: '1' } },
        flow: { to: { strokeDashoffset: '-48' } },
        blink: { '0%,49%': { opacity: '1' }, '50%,100%': { opacity: '0' } },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(22px)' },
          to: { opacity: '1', transform: 'none' },
        },
      },
      animation: {
        'float-slow': 'floatSlow 9s ease-in-out infinite',
        'float-mascot': 'floatMascot 7s ease-in-out infinite',
        'spin-slow': 'spinSlow 70s linear infinite',
        'spin-rev': 'spinRev 110s linear infinite',
        'spin-border': 'spinSlow 10s linear infinite',
        'pulse-glow': 'pulseGlow 3.6s ease-in-out infinite',
        flow: 'flow 2.4s linear infinite',
        blink: 'blink 1s steps(1) infinite',
        'fade-up': 'fadeUp 0.9s cubic-bezier(0.2,0.7,0.2,1) both',
      },
    },
  },
  plugins: [],
};
