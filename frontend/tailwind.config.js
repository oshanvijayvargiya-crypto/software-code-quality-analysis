/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Outerbase DESIGN.md tokens
        canvas: '#000000',
        surface: {
          DEFAULT: '#1a1a1a',
          elevated: '#242424',
        },
        ink: '#ffffff',
        'muted-ink': '#a3a3a3',
        action: {
          DEFAULT: '#22c55e',
          muted: '#15803d',
        },
        border: {
          DEFAULT: '#404040',
          subtle: '#262626',
        },
        // Legacy aliases mapped to Outerbase palette
        'deep-void': '#000000',
        'surface-subdued': '#1a1a1a',
        'scanner-green': '#22c55e',
        'critical-red': '#ef4444',
        'warning-amber': '#eab308',
        'muted-steel': '#a3a3a3',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        scan: {
          '0%': { transform: 'translateY(-10px)' },
          '100%': { transform: 'translateY(300px)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        scan: 'scan 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
