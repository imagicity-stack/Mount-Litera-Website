import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Palette taken from the Robotopia 1.0 poster. All text pairs pass WCAG AA.
        paper: { DEFAULT: '#F7F5FC', 2: '#EFEAF9' },
        ink: { DEFAULT: '#170E2C', muted: '#463B5E', faint: '#675C80' },
        brand: {
          DEFAULT: '#6D28D9',
          deep: '#3B1A78',
          bright: '#7C3AED',
          soft: '#C4B5FD',
          tint: '#EFE8FC'
        },
        night: { DEFAULT: '#140B26', 2: '#1D1236', text: '#EDE8F7', muted: '#B9AED0', faint: '#9387AD' }
      },
      fontFamily: {
        sans: ['var(--font-exo)', 'system-ui', 'sans-serif'],
        display: ['var(--font-exo)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        script: ['var(--font-script)', 'cursive']
      },
      keyframes: {
        fadeIn: { from: { opacity: '0' }, to: { opacity: '1' } },
        blink: { '0%,49%': { opacity: '1' }, '50%,100%': { opacity: '0' } },
        pulseDot: { '0%,100%': { opacity: '1' }, '50%': { opacity: '.35' } },
        spinSlow: { to: { transform: 'rotate(360deg)' } },
        scan: { '0%': { transform: 'translateY(-100%)' }, '100%': { transform: 'translateY(500%)' } }
      },
      animation: {
        blink: 'blink 1s steps(1) infinite',
        'pulse-dot': 'pulseDot 1.6s ease-in-out infinite',
        'spin-slow': 'spinSlow 60s linear infinite',
        'spin-slower': 'spinSlow 110s linear infinite reverse',
        scan: 'scan 4.5s cubic-bezier(.4,0,.6,1) infinite'
      }
    }
  },
  plugins: []
};

export default config;
