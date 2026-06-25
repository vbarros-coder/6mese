/**
 * MARCOS DA TIMELINE (a viagem pelos planetas) e FOTOS DA GALERIA.
 *
 * Para adicionar um marco novo: copie um objeto do array `timeline` e mude os campos.
 * Para a data: preencha quando souber (ex.: "Janeiro de 2025"). Se deixar "",
 * o cartão mostra "em breve" no lugar da data.
 *
 * As fotos são esperadas em /public/photos/ com os nomes abaixo.
 * Enquanto não existirem, aparece um placeholder rotulado.
 */

export interface TimelineMarker {
  id: string;
  /** Nome do marco (vira o "nome do planeta"). */
  title: string;
  /** Data do marco. Deixe "" se ainda não souber. */
  date: string;
  /** Texto curto que aparece no cartão. */
  text: string;
  /** Caminho da foto esperada em /public/photos/. */
  photo: string;
  /** Cores do planeta (gradiente). */
  planetFrom: string;
  planetTo: string;
  /** Cor do brilho/halo ao redor do planeta. */
  glow: string;
}

export const timeline: TimelineMarker[] = [
  {
    id: "praia",
    title: "A praia",
    date: "3 de janeiro de 2026",
    text: "Quando a gente se viu pela primeira vez, na praia.",
    photo: "/photos/timeline-01.jpg",
    planetFrom: "#3A5BFF",
    planetTo: "#0A0E27",
    glow: "#6E8BFF",
  },
  {
    id: "travessia",
    title: "A travessia",
    date: "16 de janeiro de 2026",
    text: "Quando você saiu de Curitiba e foi até São Mateus do Sul só pra me ver.",
    photo: "/photos/timeline-02.jpg",
    planetFrom: "#F6CE7B",
    planetTo: "#7A3E1D",
    glow: "#F6CE7B",
  },
  {
    id: "juntos",
    title: "Finalmente juntos",
    date: "23 de fevereiro de 2026",
    text: "Quando eu me mudei pra Curitiba e dormimos pertinho um do outro pela primeira vez.",
    photo: "/photos/timeline-03.jpg",
    planetFrom: "#FF7E9D",
    planetTo: "#3A1140",
    glow: "#FF7E9D",
  },
];

export interface GalleryPhoto {
  id: string;
  /** Caminho da foto esperada em /public/photos/. */
  photo: string;
  /** Legenda que aparece no hover/toque. */
  caption: string;
}

export const gallery: GalleryPhoto[] = [
  { id: "g1", photo: "/photos/gallery-01.jpg", caption: "o primeiro sorriso" },
  { id: "g2", photo: "/photos/gallery-02.jpg", caption: "nós dois" },
  { id: "g3", photo: "/photos/gallery-03.jpg", caption: "um dia qualquer (e perfeito)" },
  { id: "g4", photo: "/photos/gallery-04.jpg", caption: "a viagem" },
  { id: "g5", photo: "/photos/gallery-05.jpg", caption: "do seu lado" },
  { id: "g6", photo: "/photos/gallery-06.jpg", caption: "pra sempre começar" },
];
