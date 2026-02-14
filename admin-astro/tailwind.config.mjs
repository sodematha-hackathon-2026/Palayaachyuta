/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        // Divine Gold Palette
        gold: {
          400: '#E5C158',
          500: '#D4AF37',
          600: '#C9A227',
          700: '#B8920F',
        },
        // Sacred Maroon
        maroon: {
          400: '#B04060',
          500: '#A0324F',
          600: '#922B3E',
          700: '#800020',
        },
        // Cream (Light mode)
        cream: {
          50: '#FFFEF7',
          100: '#FFF9E8',
          200: '#F5EFE0',
          300: '#E8E0D0',
        },
        // Dark Surface
        surface: {
          50: '#1A1918',
          100: '#1E1D1C',
          200: '#252423',
          300: '#2D2C2A',
          400: '#3D3C3A',
          500: '#4A4947',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Playfair Display', 'serif'],
      },
      backdropBlur: {
        xs: '2px',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(212, 175, 55, 0.1)' },
          '100%': { boxShadow: '0 0 30px rgba(212, 175, 55, 0.3)' },
        },
      },
    },
  },
  plugins: [],
};
