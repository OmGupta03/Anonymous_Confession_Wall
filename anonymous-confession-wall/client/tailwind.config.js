/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        heading: ['"Playfair Display"', "serif"],
        body:    ['"DM Sans"', "sans-serif"],
      },
      colors: {
        cream:  "#F5F0E8",
        ink:    "#1A1A2E",
        blush:  "#E8A0BF",
        muted:  "#9E9E9E",
        accent: "#C9184A",
        dark: {
          bg:      "#0F0F1A",
          card:    "#1A1A2E",
          border:  "#2A2A40",
          muted:   "#6B6B8A",
        },
      },
      boxShadow: {
        soft:  "0 4px 24px rgba(0,0,0,0.07)",
        card:  "0 2px 12px rgba(0,0,0,0.08)",
        glow:  "0 0 20px rgba(201,24,74,0.15)",
      },
      keyframes: {
        fadeUp: {
          "0%":   { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pulse_soft: {
          "0%, 100%": { opacity: "1" },
          "50%":      { opacity: "0.5" },
        },
      },
      animation: {
        fadeUp:     "fadeUp 0.4s ease forwards",
        pulse_soft: "pulse_soft 1.5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};