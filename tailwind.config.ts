import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0E060C',
        surface: '#190C15',
        'surface-2': '#24111D',
        line: 'rgba(255,255,255,0.10)',
        ink: '#FBF4F6',
        muted: '#C9B6BF',
        faint: '#9C8791',
        accent: '#FF6B2C',
        // Orange buttons carry dark text (text-bg): white on orange fails WCAG AA.
        'accent-strong': '#FF6B2C',
        'accent-2': '#FF5FA8',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        display: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
      },
      screens: {
        // Two-column hero: only where the screen is wide enough beside the face.
        wide: { raw: '(min-width: 1024px) and (min-aspect-ratio: 5/4)' },
      },
      maxWidth: {
        content: '1160px',
      },
    },
  },
  plugins: [],
};

export default config;
