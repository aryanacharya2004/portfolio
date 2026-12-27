/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: ['class', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: 'var(--color-bg)',
          secondary: 'var(--color-bg-secondary)',
          surface: 'var(--color-surface)',
          elevated: 'var(--color-surface-elevated)',
        },
        fg: {
          DEFAULT: 'var(--color-text)',
          muted: 'var(--color-text-secondary)',
          subtle: 'var(--color-text-subtle)',
        },
        accent: {
          DEFAULT: 'var(--color-accent)',
          secondary: 'var(--color-accent-secondary)',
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
        hero: ['clamp(2.8rem, 7.2vw, 6.75rem)', { lineHeight: '0.96', letterSpacing: '-0.035em' }],
        section: ['clamp(2rem, 4.4vw, 3.75rem)', { lineHeight: '1.05', letterSpacing: '-0.03em' }],
        sub: ['clamp(1.25rem, 2.2vw, 1.85rem)', { lineHeight: '1.25', letterSpacing: '-0.02em' }],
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
