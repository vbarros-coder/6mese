import { Playfair_Display, Inter, Dancing_Script } from "next/font/google";

/** Título serifado elegante. */
export const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

/** Corpo em sans limpa. */
export const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

/** Detalhe em script para palavras-chave ("você", "nós"). */
export const dancingScript = Dancing_Script({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-script",
  display: "swap",
});
