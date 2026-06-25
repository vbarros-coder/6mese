import fs from "fs";
import path from "path";

/**
 * Lê /public/photos no servidor (em build/SSG) e devolve os caminhos das fotos
 * que REALMENTE existem. Assim o cliente nunca pede um arquivo inexistente
 * (o que sujaria o console com 404), e a foto aparece sozinha quando o dono
 * a adicionar e o site for reconstruído.
 *
 * Server-only: só importe isto em Server Components (ex.: app/page.tsx).
 */
export function getAvailablePhotos(): string[] {
  try {
    const dir = path.join(process.cwd(), "public", "photos");
    return fs
      .readdirSync(dir)
      .filter((file) => /\.(jpe?g|png|webp|avif|gif)$/i.test(file))
      .map((file) => `/photos/${file}`);
  } catch {
    return [];
  }
}
