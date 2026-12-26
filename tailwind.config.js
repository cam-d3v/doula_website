import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#d946ef',
          hover: '#c026d3',
          light: '#fdf4ff',
        },
        secondary: {
          DEFAULT: '#fbf5ff',
        },
        dark: {
          DEFAULT: '#101822',
          surface: '#1a2632',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
      backgroundImage: {
        watercolor: "url('/assets/watercolor-bg.png')",
      },
    },
  },
  plugins: [forms],
};
