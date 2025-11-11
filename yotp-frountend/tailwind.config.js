const withMT = require("@material-tailwind/react/utils/withMT");

module.exports = withMT({
  content: ['./src/**/*.{html,js}', './node_modules/@material-tailwind/html/**/*.{js,jsx,ts,tsx}'], // Add Material Tailwind paths
  theme: {
    extend: {},
  },
  plugins: [],
  });