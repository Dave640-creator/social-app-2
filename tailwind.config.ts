import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#12142B",        // near-black navy background
        panel: "#1B1E3B",      // card / surface
        panelLight: "#262A4D", // hover surface
        paper: "#F4F2ED",      // off-white text on dark
        pop: "#FF5C8A",        // sticker pink — primary accent
        zap: "#C6F135",        // lime — secondary accent
        line: "#33375C"        // hairline borders
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
        mono: ["var(--font-mono)"]
      },
      borderRadius: {
        sticker: "38% 62% 63% 37% / 41% 44% 56% 59%"
      }
    }
  },
  plugins: []
};
export default config;
