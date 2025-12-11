/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        "home-transparent":
          "linear-gradient(180deg, #191614 5.65%, rgba(25, 22, 20, 0.5) 50%, #191614 100%);",
      },
      colors: {
        "custom-bg": "rgba(30,35,67,.8)",
      },
    },
  },
  plugins: [],
};
