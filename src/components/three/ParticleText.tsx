"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import {
  createTextParticlePositions,
  type TextParticleOptions,
} from "@/lib/textParticles";
import { createSoftCircleTexture, easeOutCubic } from "@/lib/three-utils";

interface ParticleTextProps {
  text: string;
  color?: string;
  size?: number;
  textOptions?: TextParticleOptions;
  /** Duração (s) da animação de formação. */
  formDuration?: number;
  /** Atraso (s) antes de começar a formar. */
  delay?: number;
}

/** Partículas que se reúnem para escrever um texto (nomes no hero, data no finale). */
export default function ParticleText({
  text,
  color = "#FDF6E3",
  size = 0.06,
  textOptions,
  formDuration = 2.6,
  delay = 0.3,
}: ParticleTextProps) {
  const ref = useRef<THREE.Points>(null);
  const texture = useMemo(() => createSoftCircleTexture(64), []);

  const { targets, starts, count } = useMemo(() => {
    const targetPositions = createTextParticlePositions(text, textOptions);
    const n = targetPositions.length / 3;
    const startPositions = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const r = 5 + Math.random() * 7;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      startPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      startPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      startPositions[i * 3 + 2] = r * Math.cos(phi);
    }
    return { targets: targetPositions, starts: startPositions, count: n };
  }, [text, textOptions]);

  // Buffer "vivo" das posições atuais — começa nas posições de partida.
  const positions = useMemo(() => starts.slice(), [starts]);
  const elapsed = useRef(0);

  useFrame((_, delta) => {
    if (!ref.current || count === 0) return;
    elapsed.current += delta;
    const progress = Math.max(0, Math.min(1, (elapsed.current - delay) / formDuration));
    const e = easeOutCubic(progress);
    const time = elapsed.current;

    const attr = ref.current.geometry.attributes.position as THREE.BufferAttribute;
    const arr = attr.array as Float32Array;

    for (let i = 0; i < count; i++) {
      const ix = i * 3;
      const iy = i * 3 + 1;
      const iz = i * 3 + 2;
      const floatY = e * Math.sin(time * 0.8 + i * 0.5) * 0.012;
      arr[ix] = starts[ix] + (targets[ix] - starts[ix]) * e;
      arr[iy] = starts[iy] + (targets[iy] - starts[iy]) * e + floatY;
      arr[iz] = starts[iz] + (targets[iz] - starts[iz]) * e;
    }
    attr.needsUpdate = true;
  });

  if (count === 0) return null;

  return (
    <points ref={ref} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={size}
        map={texture}
        color={color}
        transparent
        opacity={0.96}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
