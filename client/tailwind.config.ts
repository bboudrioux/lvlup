import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: '#F9B023', foreground: '#12322A' },
        background: { DEFAULT: '#FFFFFF', dark: '#12322A' },
      },
    },
  },
  plugins: [],
};

export default config;
