/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        // Divine dark theme
        divine: {
          bg: '#0D0C0B',
          card: '#1A1918',
          cardHover: '#252320',
          border: '#2D2A27',
          surface: '#3D3835',
        },
        // Sacred gold
        gold: {
          50: '#FFF9E8',
          100: '#FFF3D1',
          200: '#FFE7A3',
          300: '#FFD874',
          400: '#E5C158',
          500: '#D4AF37',
          600: '#C9A227',
          700: '#B8920F',
          800: '#8B6914',
          900: '#5C4409',
        },
        // Maroon/Burgundy
        maroon: {
          50: '#FFE5EB',
          100: '#FFCCD5',
          200: '#FF99AC',
          300: '#FF6682',
          400: '#922B3E',
          500: '#800020',
          600: '#6B001A',
          700: '#4A0012',
          800: '#2D000B',
          900: '#150005',
        },
        // Cream shades
        cream: {
          50: '#FFFEF7',
          100: '#FFF9E8',
          200: '#F5EFE0',
          300: '#E8E0D0',
          400: '#D4C4B0',
          500: '#C9B896',
        },
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        sanskrit: ['Noto Sans Devanagari', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'divine-glow': 'radial-gradient(ellipse at center, rgba(212, 175, 55, 0.15) 0%, transparent 70%)',
        'card-shine': 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, transparent 50%, transparent 100%)',
      },
      boxShadow: {
        'divine': '0 0 60px rgba(212, 175, 55, 0.1)',
        'card': '0 4px 24px rgba(0, 0, 0, 0.3)',
        'card-hover': '0 8px 40px rgba(0, 0, 0, 0.4)',
        'glow-gold': '0 0 30px rgba(212, 175, 55, 0.3)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'scale-in': 'scaleIn 0.3s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
    },
  },
  plugins: [],
};
