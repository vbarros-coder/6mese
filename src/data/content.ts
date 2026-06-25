/**
 * CONTEÚDO CENTRAL — edite aqui os textos principais do site.
 * (Nomes do casal, data de início, frases do hero, intro.)
 */

/** Os dois nomes que se formam em partículas no HERO e no FINALE. */
export const couple = {
  person1: "Victor",
  person2: "Lucas",
} as const;

/** Como os nomes aparecem juntos nas partículas (hero). */
export const coupleParticleText = `${couple.person1}  &  ${couple.person2}`;

export const relationship = {
  /** Data de início do namoro (dd/mm/aaaa). Usada no hero. */
  startDate: "25/12/2025",
  /** Mesma data, do jeito que é "escrita nas estrelas" no FINALE. */
  startDateStars: "25 . 12 . 2025",
} as const;

export const hero = {
  /** Aparece letra por letra abaixo dos nomes. */
  tagline: "6 meses orbitando você",
  /** Texto do botão que inicia a viagem. */
  cta: "começar a viagem",
} as const;

/** SEÇÃO INTRO — uma frase curta que define o tom. */
export const intro = {
  text: "Em algum lugar entre um Natal e o agora, você virou o centro da minha órbita.",
} as const;

export const finale = {
  /** Frase pequena acima da data nas estrelas. */
  kicker: "onde tudo começou",
  /** Texto do botão que reinicia a viagem. */
  restart: "reiniciar a viagem",
} as const;
