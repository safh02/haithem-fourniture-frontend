import type { Config } from 'tailwindcss'

// Design tokens: minimal Scandinavian system (off-black + white + greys,
// photography-led, accents used sparingly). See globals.css for components.
const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: '#1D1D1B',
        dark: '#1D1D1B',
        grey: {
          50: '#F4F4F4',
          100: '#EBEBEB',
          200: '#CCCCCC',
          300: '#B5B5B5',
          400: '#949494',
          500: '#767676',
          600: '#676767',
          700: '#545454',
          800: '#3F3F3F',
          900: '#2E2E2E',
        },
        forest: {
          100: '#EBF5EC',
          400: '#788D81',
          DEFAULT: '#283833',
          500: '#283833',
          800: '#122B28',
        },
        sand: {
          100: '#FAF8EE',
          400: '#C8C0A3',
          DEFAULT: '#A79C7A',
          500: '#A79C7A',
          800: '#5F4C27',
        },
        sale: '#D02828',
        focus: '#0091C1',
        whatsapp: '#25D366',
      },
      borderRadius: {
        sm: '4px',
        DEFAULT: '4px',
        md: '6px',
        lg: '8px',
      },
      spacing: {
        page: '48px',
        18: '4.5rem',
        22: '5.5rem',
        26: '6.5rem',
        30: '7.5rem',
      },
      maxWidth: {
        text: '1072px',
        layout: '2400px',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'Helvetica Neue', 'Arial', 'sans-serif'],
        serif: ['var(--font-serif)', 'Baskerville', 'Georgia', 'serif'],
        arabic: ['var(--font-arabic)', 'var(--font-sans)', 'sans-serif'],
      },
      fontSize: {
        // Fluid heading scale, 375px -> 1440px viewport
        h1: ['clamp(2.25rem, 1.634rem + 2.63vw, 4rem)', { lineHeight: '1', letterSpacing: '-0.035em' }],
        h2: ['clamp(1.875rem, 1.479rem + 1.69vw, 3rem)', { lineHeight: '1', letterSpacing: '-0.035em' }],
        h3: ['clamp(1.625rem, 1.229rem + 1.69vw, 2.75rem)', { lineHeight: '1', letterSpacing: '-0.035em' }],
        h4: ['clamp(1.375rem, 1.111rem + 1.127vw, 2.125rem)', { lineHeight: '1', letterSpacing: '-0.035em' }],
        h5: ['clamp(1.125rem, 0.905rem + 0.939vw, 1.75rem)', { lineHeight: '1', letterSpacing: '-0.035em' }],
        h6: ['clamp(1rem, 0.868rem + 0.563vw, 1.375rem)', { lineHeight: '1', letterSpacing: '-0.035em' }],
      },
      transitionTimingFunction: {
        bo: 'cubic-bezier(.25,.1,.5,1)',
        smooth: 'cubic-bezier(.35,0,.15,1)',
      },
      animation: {
        'fade-up': 'fadeUp 0.6s cubic-bezier(.25,.1,.5,1) both',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
export default config
