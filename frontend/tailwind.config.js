/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        netflix: {
          red: '#0066FF',
          redDark: '#004CBE',
          black: '#0A0E1A',
          darkGray: '#111827',
          midGray: '#1F2937',
          lightGray: '#9CA3AF',
          white: '#FFFFFF',
        },
        primary: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
          950: '#0f172a',
        },
        accent: {
          cyan: '#06B6D4',
          blue: '#3B82F6',
          indigo: '#6366F1',
        },
      },
      backgroundImage: {
        'netflix-gradient': 'linear-gradient(180deg, rgba(0,0,0,0.8) 0%, rgba(10,14,26,1) 100%)',
        'hero-gradient': 'linear-gradient(135deg, #0A0E1A 0%, #0f172a 50%, #1e3a8a 100%)',
        'card-gradient': 'linear-gradient(145deg, #111827 0%, #1f2937 100%)',
        'glow-gradient': 'radial-gradient(circle, rgba(0,102,255,0.3) 0%, transparent 70%)',
        'shimmer': 'linear-gradient(90deg, #111827 25%, #1f2937 50%, #111827 75%)',
        'ocean-gradient': 'linear-gradient(135deg, #0066FF 0%, #00B4D8 50%, #00F5FF 100%)',
        'deep-sea': 'linear-gradient(180deg, #0A0E1A 0%, #0f2847 50%, #1e3a5f 100%)',
      },
      boxShadow: {
        'netflix': '0 0 20px rgba(0, 0, 0, 0.8)',
        'netflix-hover': '0 0 30px rgba(0, 102, 255, 0.4), 0 10px 40px rgba(0, 0, 0, 0.6)',
        'glow-red': '0 0 30px rgba(0, 102, 255, 0.5)',
        'glow-blue': '0 0 30px rgba(59, 130, 246, 0.4)',
        'inner-dark': 'inset 0 2px 4px rgba(0, 0, 0, 0.3)',
        'ocean-glow': '0 0 40px rgba(0, 180, 216, 0.3)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.7s cubic-bezier(0.16, 1, 0.3, 1)',
        'scale-up': 'scaleUp 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        'glow': 'glow 2s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'float': 'float 3s ease-in-out infinite',
        'slide-right': 'slideRight 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
        'wave': 'wave 3s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleUp: {
          '0%': { opacity: '0', transform: 'scale(0.9)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        glow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(0, 102, 255, 0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(0, 102, 255, 0.6)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        slideRight: {
          '0%': { opacity: '0', transform: 'translateX(-30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        wave: {
          '0%, 100%': { transform: 'translateY(0) scaleY(1)' },
          '50%': { transform: 'translateY(-5px) scaleY(1.05)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '1', boxShadow: '0 0 20px rgba(0, 180, 216, 0.4)' },
          '50%': { opacity: '0.8', boxShadow: '0 0 40px rgba(0, 180, 216, 0.7)' },
        },
      },
      borderRadius: {
        'none': '0',
        'sm': '4px',
        'DEFAULT': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '20px',
        '2xl': '24px',
        '3xl': '32px',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      fontSize: {
        'hero': ['clamp(2rem, 5vw, 4rem)', { lineHeight: '1.1', fontWeight: '800' }],
        'section': ['clamp(1.25rem, 3vw, 1.75rem)', { lineHeight: '1.3', fontWeight: '600' }],
      },
    },
  },
  plugins: [],
}
