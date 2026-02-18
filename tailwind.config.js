/** @type {import("tailwindcss").Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        agri: {
          50: "#effbf3",
          100: "#d8f5e2",
          200: "#b3eac8",
          300: "#80d9a6",
          400: "#4fbf7e",
          500: "#2f9b5e",
          600: "#257c4b",
          700: "#1f643d",
          800: "#1a5133",
          900: "#154228"
        }
      },
      boxShadow: {
        soft: "0 12px 32px rgba(17, 66, 40, 0.10)"
      }
    },
  },
  plugins: [],
};
