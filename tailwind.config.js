/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./Auth.Client/**/*.{js,ts,jsx,tsx}",
    "./portfolio.client/**/*.{js,ts,jsx,tsx}",
    "./Shared/components/**/*.{js,ts,jsx,tsx}",
    "./Shared/UI/components/**/*.{js,ts,jsx,tsx}",
    "./Shared/UI/router/**/*.{js,ts,jsx,tsx}",
    "./Shared/UI/axios/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', '"Nunito Sans"', 'Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      colors: {
        primary: {
          DEFAULT: '#0096C7',
          hover: '#007ea7',
          light: '#e0f2fe',
        },
      },
    },
  },
  plugins: [],
};
