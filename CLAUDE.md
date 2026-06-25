# 6 meses em órbita — bíblia do projeto

Site-presente de 6 meses de namoro (Victor & Lucas). Single-page, scroll vertical,
tema universo/constelações. Estático, sem backend. Pensado para celular e desktop.

## Visão / vibe
- Elegante e romântico, com toques divertidos (fotos flutuando, microinterações).
- Movimento **lento e intencional** nas transições principais; **leve e brincalhão** nos detalhes.
- Idioma do conteúdo: Português (BR).
- Legibilidade do texto **sempre** acima dos efeitos.

## Stack
- Next.js (App Router) + TypeScript strict
- Three.js via @react-three/fiber + @react-three/drei
- @react-three/postprocessing (bloom suave + vignette, só no hero e no finale)
- GSAP + ScrollTrigger (animações de scroll do corpo)
- Lenis (smooth scroll do site inteiro)
- Tailwind CSS + fontes via next/font (Playfair Display, Inter, Dancing Script)

## Paleta
- Fundo: azul-noite `#0A0E27` → roxo profundo (gradiente em `globals.css`).
- Estrelas/brilho: branco-azulado `#DCE6FF`.
- Dourado quente nos destaques: `#F6CE7B`.
- Acento coral (só microinterações): `#FF7E9D`.
(Definidos em `tailwind.config.ts` como `night`, `starlight`, `gold`, `coral`.)

## Regra de ouro: Lenis/3D só onde faz sentido
- **Three.js (Canvas) só no HERO e no FINALE.** Timeline, gallery e message usam
  CSS/GSAP (planetas em gradiente, fotos com `animate-floaty`) — mais leves.
- Lenis controla o scroll do site todo; o RAF do Lenis alimenta o ScrollTrigger
  num **único loop** (ver `src/components/SmoothScroll.tsx`).
- Em telas pequenas: menos partículas + DPR menor + sem antialias (ver props `mobile`).
- `prefers-reduced-motion`: nada de Canvas/3D; tudo aparece estático e legível.

## Estrutura de seções (em `src/app/page.tsx`)
1. **Hero** — campo de estrelas 3D + nomes em partículas + frase letra a letra + botão (zoom da câmera).
2. **Intro** — frase afetuosa com parallax no scroll.
3. **Timeline** — marcos como "planetas" (CSS) que entram no scroll + cartão (data, foto, texto).
4. **Gallery** — fotos placeholder flutuando, aparecendo no scroll; hover/toque com zoom + legenda.
5. **Message** — mensagem final em fade, linha por linha.
6. **Finale** — a data do namoro escrita nas estrelas (3D) + botão "reiniciar a viagem".

## Onde editar o conteúdo (sem mexer em componentes)
- `src/data/content.ts` — nomes do casal, data de início, frase do hero, intro, textos do finale.
- `src/data/memories.ts` — marcos da timeline (título, data, texto, foto) e fotos da galeria.
- `src/data/message.ts` — as linhas da mensagem final.
- Fotos: `public/photos/` (nomes exatos no README e no .txt dentro da pasta).

## Mapa de pastas
```
src/
  app/            layout.tsx, page.tsx, globals.css
  data/           content.ts, memories.ts, message.ts   <- edite aqui
  lib/            fonts, hooks, lenis, textParticles, three-utils
  components/
    SmoothScroll.tsx
    sections/     Hero, Intro, Timeline, Gallery, Message, Finale
    three/        Starfield, ParticleText, HeroCanvas, FinaleCanvas
    ui/           StarButton, TypewriterText, PhotoPlaceholder
public/photos/    fotos do dono (placeholders até existirem)
```

## Comandos
- `npm run dev` — desenvolvimento
- `npm run lint` — ESLint
- `npm run typecheck` — TypeScript (strict)
- `npm run build` — build de produção
