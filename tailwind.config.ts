import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      /** Phones, 640px included. Use `phone:` to override the base (desktop) size. */
      screens: { phone: { max: '640px' } },
      colors: {
        cream: '#F3E7D3',
        sand: '#EAD8B8',
        rust: '#A33F1C',
        navy: { DEFAULT: '#18206B', hover: '#0E1447' },
        forest: '#3E6B4F',
        marigold: '#F2C84F',
        ink: '#2B2320',
        body: '#4A3F3A',
        muted: '#6A5A52',
        line: '#DCC7A3',
        eyebrow: '#365E45',
        mist: '#E6EFE8',
        clay: '#A58766',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        script: ['"Mrs Saint Delafield"', 'cursive'],
      },
      letterSpacing: { eyebrow: '0.14em' },
      boxShadow: {
        art: '0 24px 50px rgba(30,40,20,0.22)',
        card: '0 20px 44px rgba(60,30,10,0.10)',
        portrait: '0 24px 50px rgba(60,30,10,0.18)',
      },
      backgroundImage: {
        mirror:
          'radial-gradient(circle, #FFFFFF 0%, rgba(255,255,255,.85) 25%, rgba(255,255,255,0) 70%)',
      },
      keyframes: {
        flipin: {
          from: { transform: 'perspective(800px) rotateY(-90deg)', opacity: '.4' },
          to: { transform: 'none', opacity: '1' },
        },
        draw: { from: { strokeDashoffset: '1' }, to: { strokeDashoffset: '0' } },
        pop: {
          from: { opacity: '0', transform: 'scale(.3)' },
          to: { opacity: '1', transform: 'none' },
        },
        twinkle: { '0%, 82%, 100%': { opacity: '0' }, '90%': { opacity: '.75' } },
        glint: {
          '0%': { opacity: '0', transform: 'translate(-50%,-50%) scale(.4)' },
          '35%': { opacity: '1', transform: 'translate(-50%,-50%) scale(1.5)' },
          '100%': { opacity: '0', transform: 'translate(-50%,-50%) scale(1)' },
        },
        rise: {
          from: { opacity: '0', transform: 'translateY(12px)' },
          to: { opacity: '1', transform: 'none' },
        },
      },
      animation: {
        flipin: 'flipin .45s ease both',
        'draw-1': 'draw 1.6s ease-in-out .2s both',
        'draw-2': 'draw 1.4s ease-in-out 1.2s both',
        'draw-3': 'draw 1.4s ease-in-out 2.2s both',
        'draw-4': 'draw 1.2s ease-in-out 3.2s both',
        pop: 'pop .5s ease both',
        twinkle: 'twinkle 5s ease-in-out infinite both',
        glint: 'glint 1.1s ease-out both',
        rise: 'rise .5s ease both',
      },
    },
  },
  plugins: [],
} satisfies Config
