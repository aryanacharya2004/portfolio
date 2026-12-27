/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: ['class', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: 'rgb(var(--color-bg-rgb) / <alpha-value>)',
          secondary: 'rgb(var(--color-bg-secondary-rgb) / <alpha-value>)',
          surface: 'rgb(var(--color-surface-rgb) / <alpha-value>)',
          elevated: 'rgb(var(--color-surface-elevated-rgb) / <alpha-value>)',
        },
        fg: {
          DEFAULT: 'rgb(var(--color-text-rgb) / <alpha-value>)',
          muted: 'rgb(var(--color-text-secondary-rgb) / <alpha-value>)',
          subtle: 'rgb(var(--color-text-subtle-rgb) / <alpha-value>)',
        },
        accent: {
          DEFAULT: 'rgb(var(--color-accent-rgb) / <alpha-value>)',
          secondary: 'rgb(var(--color-accent-secondary-rgb) / <alpha-value>)',
          soft: 'var(--color-accent-soft)',
        },
        line: {
          DEFAULT: 'var(--color-border)',
          strong: 'var(--color-border-strong)',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', '"Sora"', 'system-ui', 'sans-serif'],
        sans: ['"Manrope"', '"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      fontSize: {
        hero: ['clamp(2.2rem, 7vw, 6.5rem)', { lineHeight: '1.02', letterSpacing: '-0.035em' }],
        section: ['clamp(1.75rem, 4.4vw, 3.65rem)', { lineHeight: '1.08', letterSpacing: '-0.03em' }],
        sub: ['clamp(1.2rem, 2.2vw, 1.85rem)', { lineHeight: '1.25', letterSpacing: '-0.02em' }],
      },
      boxShadow: {
        elevated: '0 24px 60px -20px rgba(0, 0, 0, 0.5)',
        soft: '0 10px 30px -15px rgba(0, 0, 0, 0.35)',
        neumorph: 'var(--shadow-neumorph)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.35rem',
      },
    },
  },
  plugins: [],
};
