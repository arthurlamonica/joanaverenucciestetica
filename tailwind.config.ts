import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  corePlugins: { preflight: false },
  theme: {
    extend: {
      colors: {
        off: "#F8F5F0",
        nude: "#E6D8CA",
        gold: "#B99A6B",
        brown: "#796052",
        ink: "#25211F",
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-montserrat)", "system-ui", "sans-serif"],
        script: ["var(--font-allura)", "cursive"],
      },
      transitionTimingFunction: {
        out: "cubic-bezier(.16,1,.3,1)",
        magnetic: "cubic-bezier(.25,.46,.45,.94)",
      },
    },
  },
  plugins: [],
};
export default config;
