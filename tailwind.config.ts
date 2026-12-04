import type { Config } from "tailwindcss";

// Loaded by the @config line in app/globals.css.
const config: Config = {
  theme: {
    extend: {
      keyframes: {
        // The track holds the list twice, so -50% lands exactly on the copy.
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
      },
      animation: {
        marquee: "marquee 60s linear infinite",
      },
    },
  },
};

export default config;
