import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // Fundo base: azul-noite muito escuro -> roxo profundo
        night: {
          DEFAULT: "#070A1E",
          deep: "#05071A",
          violet: "#1B1042",
        },
        // Estrelas / brilho: branco-azulado
        starlight: "#DCE6FF",
        // Toque dourado quente nos destaques
        gold: "#F6CE7B",
        // Acento divertido: rosa/coral suave (só em microinterações)
        coral: "#FF7E9D",
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        script: ["var(--font-script)", "cursive"],
      },
      keyframes: {
        twinkle: {
          "0%, 100%": { opacity: "0.3" },
          "50%": { opacity: "1" },
        },
        floaty: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        "fade-in": {
          from: { opacity: "0", transform: "translateY(12px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        orbit: {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
      },
      animation: {
        twinkle: "twinkle 4s ease-in-out infinite",
        floaty: "floaty 6s ease-in-out infinite",
        "fade-in": "fade-in 1s ease-out forwards",
        orbit: "orbit 28s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
