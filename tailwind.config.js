/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        void: '#050505',
        surface: {
          50: '#181820',
          100: '#121218',
          200: '#0E0E14',
          300: '#0A0A0E',
          DEFAULT: '#08080C',
        },
        sony: {
          blue: '#0050FF',
          cyan: '#00D6FF',
          glow: 'rgba(0, 80, 255, 0.25)',
          cyanglow: 'rgba(0, 214, 255, 0.25)',
          muted: '#8E8E93',
          border: 'rgba(255, 255, 255, 0.08)',
          card: 'rgba(15, 15, 20, 0.65)',
        }
      },
      fontFamily: {
        sans: [
          'Inter',
          '-apple-system',
          'BlinkMacSystemFont',
          '"SF Pro Display"',
          '"SF Pro Text"',
          '"Segoe UI"',
          'Roboto',
          'sans-serif',
        ],
        mono: ['"SF Mono"', 'JetBrains Mono', 'monospace'],
      },
      letterSpacing: {
        tighter: '-0.04em',
        tight: '-0.02em',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        }
      },
      boxShadow: {
        'glow-blue': '0 0 40px -10px rgba(0, 80, 255, 0.45)',
        'glow-cyan': '0 0 40px -10px rgba(0, 214, 255, 0.45)',
        'inner-glow': 'inset 0 1px 1px 0 rgba(255, 255, 255, 0.15)',
        'subtle-glass': '0 8px 32px 0 rgba(0, 0, 0, 0.6)',
      },
      backgroundImage: {
        'sony-gradient': 'linear-gradient(135deg, #0050FF 0%, #00D6FF 100%)',
        'sony-glow': 'radial-gradient(circle at center, rgba(0,80,255,0.15) 0%, rgba(5,5,5,0) 70%)',
        'glass-radial': 'radial-gradient(ellipse at top, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.01) 100%)',
      }
    },
  },
  plugins: [],
}
