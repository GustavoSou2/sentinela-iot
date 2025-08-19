module.exports = {
  purge: [],
  darkMode: false, // or 'media' or 'class'
  theme: {
    extend: {
      colors: {
        primary: "#1F3C88",   // Azul principal
        secondary: "#F97316", // Laranja destaque
        dark: "#111827",      // Preto profundo
        light: "#EEEEEE",     // Cinza claro
      },
      fontFamily: {
        heading: ["Poppins", "sans-serif"], // Headlines e títulos
        body: ["Inter", "sans-serif"],      // Texto corrido
      },
      backgroundColor: {
        main: "#111827",       // background padrão do app
        card: "#1F3C88",       // background de cards
        highlight: "#F97316",  // background de destaques
        light: "#EEEEEE",      // fundo claro
      },
      backgroundImage: {
        "gradient-primary": "linear-gradient(135deg, #1F3C88 0%, #F97316 100%)",
        "gradient-dark": "linear-gradient(135deg, #111827 0%, #1F3C88 100%)",
        "gradient-light": "linear-gradient(135deg, #EEEEEE 0%, #F97316 100%)",
        "gradient-card": "linear-gradient(135deg, #1F3C88 0%, #111827 100%)",
      },
      screens: {
        xs: "480px",   // super small devices
        sm: "640px",   // mobile
        md: "768px",   // tablet
        lg: "1024px",  // desktop
        xl: "1280px",  // large desktop
        "2xl": "1536px" // extra large
      },
    },
  },
  variants: {
    extend: {},
  },
  plugins: [],
}
