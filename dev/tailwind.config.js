/** Gera styles.css só com as classes usadas no site. */
module.exports = {
  content: ["../*.html", "../app.js"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        darkBg: "#05070B",
        cardBg: "#0B0F17",
        electricBlue: "#0066FF",
        cyberCyan: "#00D4FF",
        neonPurple: "#7C3AED",
      },
    },
  },
};
