import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#faf0ff',
          100: '#f0d9ff',
          200: '#e1b3ff',
          300: '#d18dff',
          400: '#c267ff',
          500: '#a30964',
          600: '#6600ad',
          700: '#4a0080',
          800: '#330059',
          900: '#1a002d',
        },
        secondary: {
          50: '#f0fff0',
          100: '#dcffe1',
          200: '#b8ffc3',
          300: '#95ffa5',
          400: '#71ff87',
          500: '#58ce28',
          600: '#45a520',
          700: '#357d18',
          800: '#245510',
          900: '#122c08',
        },
        dark: {
          50: '#404040',
          100: '#2d2d2d',
          200: '#1a1a1a',
          300: '#141414',
          400: '#101010',
          500: '#0d0d0d',
          600: '#0a0a0a',
          700: '#070707',
          800: '#040404',
          900: '#000000',
        },
        accent: {
          cyan: '#4ecdc4',
          purple: '#c471ed',
          pink: '#f093fb',
          blue: '#45b7d1',
        },
      },
      animation: {
        'pulse-glow': 'pulse-glow 2s infinite',
        'glitch': 'glitch 0.3s ease-in-out',
        'fade-in': 'fade-in 0.5s ease-out',
        'scan-line': 'scan-line 3s ease-in-out infinite',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(163, 9, 100, 0.4)' },
          '50%': { boxShadow: '0 0 30px rgba(102, 0, 173, 0.7)' },
        },
        glitch: {
          '0%': { transform: 'translate(0)' },
          '20%': { transform: 'translate(-2px, 2px)' },
          '40%': { transform: 'translate(-2px, -2px)' },
          '60%': { transform: 'translate(2px, 2px)' },
          '80%': { transform: 'translate(2px, -2px)' },
          '100%': { transform: 'translate(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'scan-line': {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(200px)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
