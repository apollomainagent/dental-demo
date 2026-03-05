import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#FAFAF8",
        foreground: "#0A0A0A",
        sage: {
          50: '#f2f8f5',
          100: '#e1f0e8',
          200: '#c4dfd2',
          300: '#9bc4b4',
          400: '#6ea38f',
          500: '#4d8771',
          600: '#3a6b58',
          700: '#305648',
          800: '#28463c',
          900: '#2D6A4F', // The core accent
          950: '#1b322a',
        }
      },
      fontFamily: {
        sans: ['var(--font-inter)'],
        serif: ['var(--font-playfair)'],
      },
    },
  },
  plugins: [],
};
export default config;
