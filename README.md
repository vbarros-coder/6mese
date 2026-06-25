# 6 meses em órbita 🪐

Um site-presente de 6 meses de namoro — uma viagem por estrelas, planetas e memórias.
Single-page, tema universo, feito para celular e desktop.

## Como rodar localmente

```bash
npm install
npm run dev
```

Abra http://localhost:3000

## ⭐ O que VOCÊ precisa adicionar: as fotos

Coloque as imagens em **`public/photos/`** com **exatamente** estes nomes
(enquanto não existirem, o site mostra um placeholder rotulado no lugar):

| Arquivo | Onde aparece |
|---|---|
| `public/photos/timeline-01.jpg` | Timeline — "A praia" |
| `public/photos/timeline-02.jpg` | Timeline — "A travessia" |
| `public/photos/timeline-03.jpg` | Timeline — "Finalmente juntos" |
| `public/photos/gallery-01.jpg` | Galeria flutuante |
| `public/photos/gallery-02.jpg` | Galeria flutuante |
| `public/photos/gallery-03.jpg` | Galeria flutuante |
| `public/photos/gallery-04.jpg` | Galeria flutuante |
| `public/photos/gallery-05.jpg` | Galeria flutuante |
| `public/photos/gallery-06.jpg` | Galeria flutuante |

> Se usar `.png` em vez de `.jpg`, troque a extensão também em `src/data/memories.ts`.

## ✍️ Onde editar os textos

Tudo fica em `src/data/` — você não precisa abrir nenhum componente:

- **Nomes, data do namoro, frase do hero e da intro:** `src/data/content.ts`
- **Marcos da timeline (título, data, texto, foto):** `src/data/memories.ts`
  - As **datas** estão em branco (`date: ""`) — preencha quando quiser (ex.: `"Janeiro de 2025"`).
    Em branco, o cartão mostra "em breve".
  - Para adicionar um marco novo, copie um bloco do array `timeline`.
- **Mensagem final (linha por linha):** `src/data/message.ts`

## Stack

Next.js (App Router) · TypeScript strict · Three.js (@react-three/fiber + drei +
postprocessing) · GSAP + ScrollTrigger · Lenis · Tailwind CSS.

Veja a visão completa, paleta e regras de arquitetura em **`CLAUDE.md`**.

## Scripts

| Comando | O que faz |
|---|---|
| `npm run dev` | desenvolvimento (localhost:3000) |
| `npm run build` | build de produção |
| `npm run lint` | ESLint |
| `npm run typecheck` | checagem de tipos (TypeScript strict) |

## Acessibilidade & performance

- Respeita `prefers-reduced-motion`: quem ativa isso recebe uma versão estática
  e legível, sem o 3D pesado.
- Em telas pequenas, a contagem de partículas e a qualidade do 3D são reduzidas.

## Deploy (Vercel)

```bash
npm i -g vercel      # se ainda não tiver
vercel login
vercel               # cria o projeto (preview)
vercel --prod        # publica em produção
```

Ou conecte o repositório em https://vercel.com/new — o Next.js é detectado
automaticamente, sem configuração extra.
