"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { createSoftCircleTexture } from "@/lib/three-utils";

interface StarfieldProps {
  count?: number;
  radius?: number;
  rotationSpeed?: number;
  color?: string;
  size?: number;
  opacity?: number;
}

/** Campo de estrelas (Points) com rotação lenta — o "parallax" de fundo do espaço. */
export default function Starfield({
  count = 4000,
  radius = 60,
  rotationSpeed = 0.012,
  color = "#DCE6FF",
  size = 0.35,
  opacity = 0.9,
}: StarfieldProps) {
  const ref = useRef<THREE.Points>(null);
  const texture = useMemo(() => createSoftCircleTexture(64), []);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = radius * (0.35 + Math.random() * 0.65);
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, [count, radius]);

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * rotationSpeed;
    ref.current.rotation.x += delta * rotationSpeed * 0.3;
  });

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
        opacity={opacity}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
