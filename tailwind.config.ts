import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          sky: 'var(--brand-sky)',
          sun: 'var(--brand-sun)',
          grass: 'var(--brand-grass)',
          coral: 'var(--brand-coral)',
          purple: 'var(--brand-purple)',
          cream: 'var(--brand-cream)',
          dark: 'var(--brand-dark)',
        },
      },
      fontFamily: {
        display: ['Fredoka', 'cursive'],
        body: ['Nunito', 'sans-serif'],
      },
      boxShadow: {
        sky: '0 18px 40px rgba(91, 184, 245, 0.25)',
        coral: '0 18px 40px rgba(239, 71, 111, 0.24)',
        sun: '0 18px 40px rgba(255, 209, 102, 0.3)',
        grass: '0 18px 40px rgba(6, 214, 160, 0.24)',
      },
      backgroundImage: {
        hero: 'radial-gradient(circle at top, rgba(255,255,255,0.35), transparent 48%), linear-gradient(180deg, rgba(91,184,245,0.9) 0%, rgba(60,123,219,0.95) 54%, rgba(26,26,46,0.98) 100%)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        cloud: {
          '0%': { transform: 'translateX(-10%)' },
          '100%': { transform: 'translateX(110vw)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 0 rgba(255, 209, 102, 0.25)' },
          '50%': { boxShadow: '0 0 40px rgba(255, 209, 102, 0.45)' },
        },
      },
      animation: {
        float: 'float 3s ease-in-out infinite',
        cloud: 'cloud 24s linear infinite',
        'pulse-glow': 'pulseGlow 2.2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
} satisfies Config
