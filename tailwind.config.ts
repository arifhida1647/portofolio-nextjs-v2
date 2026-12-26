import type { Config } from "tailwindcss";
const withMT = require("@material-tailwind/react/utils/withMT");

const config: Config = withMT({
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // coolors.co/0a090c-f0edee-07393c-2c666e-90ddf0
      colors: {
        ink: "#0A090C",
        paper: "#F0EDEE",
        deep: "#07393C",
        teal: "#2C666E",
        sky: "#90DDF0",
      },
    },
  },
  plugins: [],
});

export default config;
