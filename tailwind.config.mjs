/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        bg: '#0f0f0f',
        'bg-card': '#1a1a1a',
        border: '#2a2a2a',
        text: '#e5e5e5',
        muted: '#888888',
        accent: '#00ff9f',
        'accent-dim': '#00cc7a',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      typography: (theme) => ({
        invert: {
          css: {
            '--tw-prose-body': theme('colors.text / 1'),
            '--tw-prose-headings': '#ffffff',
            '--tw-prose-links': theme('colors.accent / 1'),
            '--tw-prose-bold': '#ffffff',
            '--tw-prose-code': theme('colors.accent / 1'),
            '--tw-prose-pre-bg': theme('colors.bg-card / 1'),
            '--tw-prose-hr': theme('colors.border / 1'),
            '--tw-prose-quotes': theme('colors.muted / 1'),
          },
        },
      }),
    },
  },
  plugins: [require('@tailwindcss/typography')],
};
