import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: "#1B3A5C",
        teal: {
          DEFAULT: "#2A9D8F",
          light: "#4DBDAF",
        },
        sky: "#E8F4F8",
        slate: "#5B7A8A",
        mist: "#F0F7FA",
        gold: "#C9A84C",
        divider: "#E2EDF2",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "fade-white-mist":
          "linear-gradient(180deg, #FFFFFF 0%, #F7FBFC 45%, #F0F7FA 100%)",
        "fade-mist-white":
          "linear-gradient(180deg, #F0F7FA 0%, #F7FBFC 55%, #FFFFFF 100%)",
        "fade-white-sky":
          "linear-gradient(180deg, #FFFFFF 0%, #F4FAFB 50%, #E8F4F8 100%)",
        "fade-sky-white":
          "linear-gradient(180deg, #E8F4F8 0%, #F4FAFB 50%, #FFFFFF 100%)",
        "fade-white-navy":
          "linear-gradient(180deg, #FFFFFF 0%, #E8F4F8 30%, #1B3A5C 100%)",
        "fade-navy-deep":
          "linear-gradient(180deg, #1B3A5C 0%, #152E4A 100%)",
      },
      boxShadow: {
        soft: "0 4px 24px rgba(27, 58, 92, 0.07)",
        card: "0 2px 12px rgba(27, 58, 92, 0.05), 0 8px 32px rgba(42, 157, 143, 0.06)",
      },
    },
  },
  plugins: [],
};

export default config;
