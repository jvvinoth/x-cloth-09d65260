/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#00FF66',
        secondary: '#0A0A0A',
        accent: '#00FF66',
        background: '#0D0D0D',
        surface: '#1A1A1A',
        text: {
          DEFAULT: '#FFFFFF',
          muted: '#A3A3A3',
        },
        border: '#2A2A2A',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        heading: ['Space Grotesk', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
