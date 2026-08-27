/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        tg: {
          primary: "#245C3A",
          secondary: "#6F8F72",
          accent: "#3FA66B",
          highlight: "#D9A441",
          terracotta: "#D9785B",
          bg: "#F7F5EF",
          card: "#FFFFFF",
          surface: "#EEF2E8",
          border: "#D8DED2",
          text: "#243126",
          textsec: "#66736A",
          muted: "#8B958D",
          success: "#3D8B5A",
          warning: "#D39A32",
          error: "#C85A4A",
        }
      },
      keyframes: {
        "fade-in-up": {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "pulse-slow": {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: ".8", transform: "scale(1.05)" },
        },
        "glow": {
          "0%, 100%": { boxShadow: "0 0 15px rgba(63, 166, 107, 0.2)" },
          "50%": { boxShadow: "0 0 30px rgba(63, 166, 107, 0.6)" },
        }
      },
      animation: {
        "fade-in-up": "fade-in-up 0.6s ease-out forwards",
        "pulse-slow": "pulse-slow 4s ease-in-out infinite",
        "glow": "glow 3s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
