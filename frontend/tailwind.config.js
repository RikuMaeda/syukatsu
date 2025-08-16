/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // 無印良品風カラーパレット
        primary: {
          50: '#fefefe',
          100: '#f8f8f8',
          200: '#f0f0f0',
          300: '#e5e5e5',
          400: '#cccccc',
          500: '#999999',
          600: '#666666',
          700: '#333333',
          800: '#1a1a1a',
          900: '#0d0d0d',
        },
        accent: {
          brown: '#8b4513',
          'orange-brown': '#d2691e',
          'forest-green': '#228b22',
          'steel-blue': '#4682b4',
          violet: '#9370db',
        },
        bg: {
          'orange-light': '#fff8f0',
          'green-light': '#f0fff0',
          'blue-light': '#f0f8ff',
          'violet-light': '#f5f0ff',
        },
        rank: {
          s: '#8b4513',
          a: '#d2691e',
          b: '#228b22',
          c: '#999999',
        }
      },
      fontFamily: {
        sans: [
          'Hiragino Kaku Gothic ProN',
          'Hiragino Sans',
          'Meiryo',
          'system-ui',
          '-apple-system',
          'sans-serif'
        ],
      },
      fontSize: {
        'xs': '10px',
        'sm': '12px',
        'base': '13px',
        'lg': '14px',
        'xl': '16px',
        '2xl': '18px',
      },
      letterSpacing: {
        tight: '0.1px',
        normal: '0.2px',
        wide: '0.3px',
        wider: '0.5px',
      },
      lineHeight: {
        tight: '1.4',
        normal: '1.6',
        relaxed: '1.8',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
      },
      borderRadius: {
        'sm': '2px',
      },
      boxShadow: {
        'soft': '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
        'medium': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-in-out',
        'slide-in': 'slideIn 0.3s ease-in-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideIn: {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}