/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        pixel: ['"Press Start 2P"', 'monospace'],
      },
      colors: {
        dirt: {
          light: '#8d6e63',
          DEFAULT: '#795548',
          dark: '#5d4037',
        },
        grass: {
          light: '#66bb6a',
          DEFAULT: '#4caf50',
          dark: '#2e7d32',
        },
        sky: {
          light: '#b3e5fc',
          DEFAULT: '#42a5f5',
          dark: '#1a237e',
        },
      },
      animation: {
        'shake': 'shake 0.4s ease-out',
        'cloud-drift': 'cloudDrift 50s linear infinite',
        'twinkle': 'twinkle 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
