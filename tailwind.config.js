 /** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './App.{js,jsx,ts,tsx}',
    './src/**/*.{js,jsx,ts,tsx}',
    './global.css',
  ],
  presets: [require('nativewind/preset')],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: '#7C4DFF',
        brandLight: '#9C6BFF',
        brandStrong: '#6B3BCC',
        brandDark: '#8B5CF6',
        brandDarkLight: '#A78BFA',
        brandDarkStrong: '#7C3AED',
        background: '#F9F9FB',
        backgroundDark: '#0F0F14',
        surface: '#FFFFFF',
        surfaceDark: '#22232B',
        card: '#FFFFFF',
        cardDark: '#1A1B22',
        foreground: '#212121',
        foregroundDark: '#F4F4F5',
        muted: '#757575',
        mutedDark: '#A1A1AA',
        border: '#E0E0E0',
        borderDark: '#2E2F38',
        success: '#4CAF50',
        successDark: '#22C55E',
        danger: '#F44336',
        dangerDark: '#EF4444',
      },
      fontFamily: {
        sans: ['Inter', 'System'],
      },
      borderRadius: {
        xl: '12px',
        '2xl': '16px',
      },
      boxShadow: {
        card: '0 10px 24px rgba(17, 24, 39, 0.08)',
      },
    },
  },
  plugins: [],
};
