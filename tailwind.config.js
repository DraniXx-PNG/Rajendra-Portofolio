/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        void: {
          DEFAULT: "#050505",
          raised: "#090909",
          panel: "#111111",
        },
        ink: {
          primary: "#F2F2F2",
          secondary: "#8A8A8A",
          faint: "#4A4A4A",
        },
        ego: {
          magenta: "#FF006F",
          deep: "#D90063",
          cyan: "#6DEBFF",
        },
      },
      fontFamily: {
        display: ["'Anton'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'Space Grotesk'", "monospace"],
      },
      borderRadius: {
        none: "0px",
        sm: "2px",
      },
    },
  },
  plugins: [],
};
