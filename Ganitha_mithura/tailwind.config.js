/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        character: {
          skin: '#FDBCB4',
          hair: '#8B4513',
          eyes: '#4A90E2',
          mouth: '#FF6B9D',
          'mouth-happy': '#FF1493',
          jacket: '#E6E6E6',
          skirt: '#DC143C',
          book: '#DC143C',
          shoes: '#8B0000',
        },
        ui: {
          background: '#f0f0f0',
          'bubble-border': '#4A90E2',
          'bubble-background': '#FFFFFF',
        }
      },
      fontFamily: {
        'character': ['System'],
      },
      animation: {
        'bounce-character': 'bounce 1s ease-in-out infinite',
        'wave-arm': 'wave 0.8s ease-in-out infinite',
        'blink': 'blink 0.15s ease-in-out',
      },
      keyframes: {
        wave: {
          '0%, 100%': { transform: 'rotate(-30deg)' },
          '50%': { transform: 'rotate(30deg)' },
        },
        blink: {
          '0%, 100%': { transform: 'scaleY(1)' },
          '50%': { transform: 'scaleY(0.1)' },
        }
      }
    },
  },
  plugins: [],
}