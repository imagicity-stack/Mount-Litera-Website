import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        void: { DEFAULT: '#05070F', 900: '#05070F', 800: '#080C18', 700: '#0B1122', 600: '#111A30' },
        cyan: { DEFAULT: '#00E5FF', soft: '#7DF3FF', dim: '#0098AA' },
        signal: { DEFAULT: '#FF6B1A', soft: '#FF9A5C' },
        ink: { DEFAULT: '#E6F1FF', muted: '#9DB0C8', faint: '#6B7C95' }
      },
      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace']
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(0,229,255,.45), 0 0 24px -4px rgba(0,229,255,.45)',
        'glow-signal': '0 0 0 1px rgba(255,107,26,.6), 0 0 28px -6px rgba(255,107,26,.7)'
      },
      keyframes: {
        fadeIn: { from: { opacity: '0' }, to: { opacity: '1' } },
        blink: { '0%,49%': { opacity: '1' }, '50%,100%': { opacity: '0' } },
        sweep: { '0%': { transform: 'translateY(-100%)' }, '100%': { transform: 'translateY(100vh)' } },
        pulseDot: { '0%,100%': { opacity: '1' }, '50%': { opacity: '.35' } }
      },
      animation: {
        blink: 'blink 1s steps(1) infinite',
        sweep: 'sweep 7s linear infinite',
        'pulse-dot': 'pulseDot 1.6s ease-in-out infinite'
      }
    }
  },
  plugins: []
};

export default config;
