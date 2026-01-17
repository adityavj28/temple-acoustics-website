import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fef8ed',
          100: '#fdefd6',
          200: '#fcdcad',
          300: '#f9c179',
          400: '#f59e3a',
          500: '#f28214',
          600: '#e3660a',
          700: '#bc4d0a',
          800: '#953e10',
          900: '#793510',
        },
        sandstone: {
          50: '#faf8f4',
          100: '#f4f0e8',
          200: '#e8dfd0',
          300: '#d9c8b0',
          400: '#c8ab87',
          500: '#b8936a',
          600: '#a7805a',
          700: '#8b684c',
          800: '#725541',
          900: '#5f4839',
        },
        copper: {
          50: '#fef4f2',
          100: '#fde7e2',
          200: '#fbd2ca',
          300: '#f7b1a5',
          400: '#f2826e',
          500: '#e85d42',
          600: '#d64529',
          700: '#b3371f',
          800: '#94301e',
          900: '#7c2d1f',
        },
        dark: {
          50: '#1a1a1a',
          100: '#151515',
          200: '#121212',
          300: '#0f0f0f',
          400: '#0d0d0d',
          500: '#0a0a0a',
        },
      },
      fontFamily: {
        serif: ['Playfair Display', 'Cinzel', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-in-out',
        'slide-up': 'slideUp 0.8s ease-out',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'sound-wave': 'soundWave 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(30px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(242, 130, 20, 0.5)' },
          '100%': { boxShadow: '0 0 20px rgba(242, 130, 20, 0.8)' },
        },
        soundWave: {
          '0%, 100%': { transform: 'scaleY(0.5)' },
          '50%': { transform: 'scaleY(1)' },
        },
      },
    },
  },
  plugins: [],
}
export default config
