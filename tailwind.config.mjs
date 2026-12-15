/**
 * Themed colour backed by an RGB-channel variable in src/styles/global.css.
 * Light and dark values are switched there, so opacity modifiers still work.
 */
const v = (name) => `rgb(var(--rgb-${name}) / <alpha-value>)`;

/** Publication-type and badge tones: -bg, -fg and -line for each tone. */
const tones = Object.fromEntries(
  ['journal', 'conference', 'workshop', 'preprint', 'chapter', 'poster', 'demo', 'thesis', 'report', 'success', 'warning'].flatMap(
    (tone) => ['bg', 'fg', 'line'].map((part) => [`${tone}-${part}`, `var(--tone-${tone}-${part})`]),
  ),
);

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        // Text
        ink: { DEFAULT: v('ink'), deep: v('ink-deep'), soft: v('ink-soft') },
        body: { 1: v('body-1'), 2: v('body-2'), 3: v('body-3'), 4: v('body-4'), 5: v('body-5') },
        muted: { DEFAULT: v('muted'), 2: v('muted-2'), 3: v('muted-3'), 4: v('muted-4'), 5: v('muted-5') },
        'code-text': v('code-text'),
        accent: {
          DEFAULT: v('accent'),
          hover: v('accent-hover'),
          solid: v('accent-solid'),
          'solid-hover': v('accent-solid-hover'),
          line: 'var(--veil-accent-line)',
        },
        signal: { DEFAULT: v('signal'), soft: v('signal-soft') },

        // Backgrounds
        paper: v('paper'),
        raised: v('raised'),
        surface: { DEFAULT: v('surface'), veil: 'var(--veil-surface)' },
        chip: v('chip'),
        // Update activity scale (month chips on /updates/), 0 = none to 4 = most
        activity: Object.fromEntries([0, 1, 2, 3, 4].map((n) => [n, v(`activity-${n}`)])),
        'on-activity': Object.fromEntries([0, 1, 2, 3, 4].map((n) => [n, v(`on-activity-${n}`)])),
        placeholder: v('placeholder'),
        code: v('code'),
        inverse: v('inverse'),

        // Borders
        line: {
          DEFAULT: v('line'),
          2: v('line-2'),
          3: v('line-3'),
          active: v('line-active'),
          veil: 'var(--veil-line)',
          hover: 'var(--veil-line-hover)',
          emphasis: 'var(--veil-line-emphasis)',
        },

        tone: tones,

        // Static brand colours: identical in both themes
        terracotta: { DEFAULT: '#DF5B38', soft: '#F18A6E' },
        navy: { DEFAULT: '#1E3A8A', soft: '#9CA9CE' },
      },
      fontFamily: {
        sans: ['Manrope', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
        serif: ['Newsreader', 'Georgia', 'serif'],
      },
      maxWidth: {
        content: '64rem',   // max-w-5xl equivalent
        prose: '48rem',     // max-w-3xl equivalent
      },
      typography: {
        DEFAULT: {
          css: {
            maxWidth: '48rem',
            // Theme variables from global.css, so prose follows dark mode too.
            color: 'rgb(var(--rgb-prose-body))',
            a: {
              color: 'rgb(var(--rgb-accent))',
              '&:hover': { color: 'rgb(var(--rgb-signal))' },
            },
            'h1,h2,h3,h4': {
              fontFamily: 'Newsreader, Georgia, serif',
              color: 'rgb(var(--rgb-ink))',
            },
            code: {
              backgroundColor: 'rgb(var(--rgb-chip))',
              padding: '0.125rem 0.375rem',
              borderRadius: '0.25rem',
              fontWeight: '400',
            },
            'code::before': { content: '""' },
            'code::after': { content: '""' },
          },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
};
