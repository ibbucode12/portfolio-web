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
        background: "var(--background)",
        foreground: "var(--foreground)",
        carbon: "#050505",
        graphite: {
          DEFAULT: "#121212",
          dark: "#0a0a0a",
          mid: "#181818",
          light: "#262626",
          border: "#333333",
        },
        ember: {
          DEFAULT: "#F37512",
          highlight: "#FBD5A5",
        },
        bone: "#F2F2EC",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-sans)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      animation: {
        "spin-slow": "spin 12s linear infinite",
        marquee: "marquee 25s linear infinite",
        "shimmer-fill": "shimmer-fill 1.5s ease-in-out infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
