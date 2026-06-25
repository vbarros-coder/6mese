/**
 * Gera posições 3D de partículas que desenham um texto.
 *
 * Técnica: desenha o texto num canvas 2D fora da tela, lê os pixels,
 * e para cada pixel "aceso" (alpha alto) cria uma partícula na posição
 * correspondente do espaço 3D (centralizada na origem).
 *
 * Só roda no cliente (usa document/canvas).
 */
export interface TextParticleOptions {
  fontSize?: number;
  fontWeight?: number | string;
  fontFamily?: string;
  /** Distância de amostragem em pixels (maior = menos partículas = mais leve). */
  step?: number;
  /** Escala do mundo 3D por pixel amostrado. */
  scale?: number;
  /** Espessura aleatória no eixo z. */
  depth?: number;
}

export function createTextParticlePositions(
  text: string,
  options: TextParticleOptions = {},
): Float32Array {
  const {
    fontSize = 180,
    fontWeight = 700,
    fontFamily = "Georgia, 'Times New Roman', serif",
    step = 4,
    scale = 0.012,
    depth = 0.25,
  } = options;

  if (typeof document === "undefined") return new Float32Array(0);

  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return new Float32Array(0);

  const font = `${fontWeight} ${fontSize}px ${fontFamily}`;
  ctx.font = font;
  const metrics = ctx.measureText(text);
  const padding = fontSize * 0.4;
  const width = Math.max(2, Math.ceil(metrics.width + padding * 2));
  const height = Math.ceil(fontSize * 1.6);

  canvas.width = width;
  canvas.height = height;

  // Redimensionar o canvas reseta o contexto — reaplicar o estilo do texto.
  ctx.font = font;
  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, width / 2, height / 2);

  const data = ctx.getImageData(0, 0, width, height).data;
  const points: number[] = [];

  for (let y = 0; y < height; y += step) {
    for (let x = 0; x < width; x += step) {
      const alpha = data[(y * width + x) * 4 + 3];
      if (alpha > 128) {
        const px = (x - width / 2) * scale;
        const py = -(y - height / 2) * scale;
        const pz = (Math.random() - 0.5) * depth;
        points.push(px, py, pz);
      }
    }
  }

  return new Float32Array(points);
}
