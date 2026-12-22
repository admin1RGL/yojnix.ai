import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#F2E5D2',
        sand: '#EAD7B7',
        rust: '#A23E1C',
        navy: '#171F6A',
        forest: '#3D694E',
        marigold: '#F1C74E',
        ink: '#1E1E1E',
        body: '#4A4A4A',
        label: '#6B6B6B',
        divider: '#E0CFB5',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        script: ['"Mrs Saint Delafield"', 'cursive'],
      },
      letterSpacing: { eyebrow: '0.12em' },
    },
  },
  plugins: [],
} satisfies Config
