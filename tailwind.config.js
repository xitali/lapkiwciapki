/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#FF7043',
          hover: '#F4511E',
          light: '#FFEDE6',
          subtle: '#FFF5F0',
        },
        secondary: {
          DEFAULT: '#FFB300',
          light: '#FFF8E1',
        },
        accentPink: {
          DEFAULT: '#FF5376',
          light: '#FFEBF0',
        },
        accentMint: {
          DEFAULT: '#2EC4B6',
          light: '#E6FAF8',
        },
        accentPurple: {
          DEFAULT: '#845EC2',
          light: '#F3EFFF',
        }
      },
      fontFamily: {
        heading: ['Fredoka', 'Quicksand', 'sans-serif'],
        body: ['Plus Jakarta Sans', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
