import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: ['selector', '[data-theme="dark"]'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Noto Sans JP"', 'sans-serif'],
        jp: ['"Noto Sans JP"', 'sans-serif'],
      },
      colors: {
        washi: 'var(--washi-cream)',
        rice: 'var(--rice-paper)',
        sand: 'var(--soft-sand)',
        washiStage: 'var(--washi-stage)',
        torii: 'var(--torii-red)',
        vermilion: 'var(--vermilion-orange)',
        persimmon: 'var(--persimmon-orange)',
        sumi: 'var(--sumi-ink)',
        sumiMuted: 'var(--sumi-muted)',
        hankoGold: 'var(--hanko-gold)',
      },
      borderRadius: {
        sheet: '32px',
        cardLg: '28px',
        card: '22px',
      },
      boxShadow: {
        card: '0 2px 10px rgba(42, 29, 24, 0.06)',
        sheet: '0 -8px 24px rgba(42, 29, 24, 0.12)',
        popover: '0 20px 50px rgba(42, 29, 24, 0.22)',
      },
    },
  },
  plugins: [],
};

export default config;
