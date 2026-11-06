/** @type {import('tailwindcss').Config} */
// Colours come from CSS variables in src/styles/tokens.css (the top spot design system),
// so the light and dark themes switch by changing data-theme on <html>.
const v = (name) => `var(--${name})`;

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: v('bg'),
        surface: v('surface'),
        sunk: v('surface-sunk'),
        ink: v('ink'),
        muted: v('ink-muted'),
        line: v('line'),
        primary: v('primary'),
        'on-primary': v('on-primary'),
        accent: v('accent'),
        'accent-ink': v('accent-ink'),
        'accent-tint': v('accent-tint'),
        'accent-deep': v('accent-deep'),
        golden: v('golden'),
        'on-golden': v('on-golden'),
        'ink-black': v('ink-black'),
        'on-photo': v('on-photo'),
        'on-photo-muted': v('on-photo-muted'),
        'on-accent-muted': v('on-accent-muted'),
      },
      fontFamily: {
        sans: ['Commissioner', '"Segoe UI"', 'system-ui', 'sans-serif'],
        logo: ['Outfit', 'Commissioner', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        field: '12px',
        card: '24px',
      },
      transitionTimingFunction: {
        spring: 'cubic-bezier(.34,1.56,.64,1)',
        out: 'cubic-bezier(.2,.8,.2,1)',
      },
    },
  },
  plugins: [],
};
