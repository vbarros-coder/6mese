import * as THREE from "three";

/**
 * Cria uma textura circular suave (gradiente radial) para usar em pointsMaterial,
 * deixando cada estrela com um glow redondo em vez de um quadradinho.
 * Só roda no cliente.
 */
export function createSoftCircleTexture(size = 64): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;

  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const half = size / 2;
  const gradient = ctx.createRadialGradient(half, half, 0, half, half, half);
  gradient.addColorStop(0, "rgba(255,255,255,1)");
  gradient.addColorStop(0.2, "rgba(255,255,255,0.95)");
  gradient.addColorStop(0.5, "rgba(255,255,255,0.35)");
  gradient.addColorStop(1, "rgba(255,255,255,0)");

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

/** Easing suave (desaceleração) para as animações de formação. */
export function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}
