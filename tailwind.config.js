/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#08111f",
        mist: "#e8f0ff",
        sky: "#6ea8fe",
        peach: "#ff9f6e",
        mint: "#97f0cf",
      },
      fontFamily: {
        sans: ["'Sora'", "ui-sans-serif", "system-ui"],
      },
      boxShadow: {
        glow: "0 24px 60px rgba(8, 17, 31, 0.24)",
      },
      animation: {
        float: "float 8s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
      },
    },
  },
  plugins: [],
};
