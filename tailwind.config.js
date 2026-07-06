/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          900: '#0a0c10',
          800: '#12151c',
          700: '#1a1e28',
          600: '#242936',
          500: '#2e3544',
        },
        brass: {
          400: '#d4a855',
          500: '#c69c3e',
          600: '#a8832d',
        },
        clay: {
          400: '#c4846c',
          500: '#a86b52',
          600: '#8a5240',
        },
        rust: {
          400: '#c45c3a',
          500: '#a84828',
        },
        success: {
          400: '#5cb85c',
          500: '#4a9a4a',
        },
        warning: {
          400: '#f0ad4e',
          500: '#d99a3a',
        },
        error: {
          400: '#d9534f',
          500: '#c9302c',
        },
      },
      fontFamily: {
        serif: ['Fraunces', 'serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
      },
      borderRadius: {
        'none': '0',
      },
      boxShadow: {
        'inner-glow': 'inset 0 1px 0 rgba(255, 255, 255, 0.05)',
        'subtle': '0 2px 8px rgba(0, 0, 0, 0.3)',
        'card': '0 4px 16px rgba(0, 0, 0, 0.4)',
      },
      backgroundImage: {
        'grain': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%' height='100%' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E\")",
      },
      padding: {
        'safe': 'env(safe-area-inset-bottom, 0px)',
      },
    },
  },
  plugins: [],
  safelist: [
    {
      pattern: /^bg-(brass|clay|success)-500\/10$/,
    },
    {
      pattern: /^border-(brass|clay|success)-500$/,
    },
    {
      pattern: /^text-(brass|clay|success)-400$/,
    },
    {
      pattern: /^text-(brass|clay)-400$/,
    },
  ],
};
