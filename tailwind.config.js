/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        emerald: '#1F6F5C',
        sage: '#E3EFE0',
        ivory: '#FFF8E7',
        butter: '#FCEBB6',
        marigold: '#F2B33D',
        gold: '#B8892E',
        ink: '#20352D',
        leaf: '#5F8D4E',
      },
      fontFamily: {
        script: ['"Great Vibes"', 'cursive'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        devanagari: ['"Tiro Devanagari Marathi"', 'serif'],
      },
      maxWidth: {
        invite: '430px',
      },
    },
  },
  plugins: [],
};
