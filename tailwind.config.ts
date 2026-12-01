import type { Config } from 'tailwindcss';

/**
 * Editorial palette: warm paper, near-black ink, one vermilion accent.
 */
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  // hover: styles only on devices that can hover, so taps don't leave them stuck on touch screens.
  future: { hoverOnlyWhenSupported: true },
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
      },
      colors: {
        paper: '#F3F1EC',
        ink: '#0F0F0E',
        mute: '#6F6C66',
        line: '#D9D5CC',
        accent: '#E2401C',
      },
      maxWidth: {
        site: '1440px',
      },
    },
  },
  plugins: [],
};

export default config;
