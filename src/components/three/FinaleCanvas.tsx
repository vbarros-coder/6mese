"use client";

import { Canvas, useThree, useFrame } from "@react-three/fiber";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import { useRef } from "react";
import Starfield from "./Starfield";
import ParticleText from "./ParticleText";
import { relationship } from "@/data/content";

/** Parallax muito leve, sem zoom — o finale é contemplativo. */
function GentleDrift() {
  const { camera } = useThree();
  const t = useRef(0);
  useFrame((_, delta) => {
    t.current += delta;
    camera.position.x = Math.sin(t.current * 0.15) * 0.4;
    camera.position.y = Math.cos(t.current * 0.12) * 0.25;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function FinaleCanvas({ mobile }: { mobile: boolean }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 60 }}
      dpr={mobile ? [1, 1.5] : [1, 2]}
      gl={{ antialias: !mobile, powerPreference: "high-performance" }}
    >
      <color attach="background" args={["#070A1E"]} />

      <Starfield
        count={mobile ? 1600 : 4800}
        radius={64}
        rotationSpeed={0.01}
        color="#DCE6FF"
        size={0.3}
      />
      <Starfield
        count={mobile ? 120 : 320}
        radius={46}
        rotationSpeed={0.018}
        color="#FF9DB5"
        size={0.5}
        opacity={0.8}
      />

      <ParticleText
        text={relationship.startDateStars}
        color="#F6CE7B"
        size={mobile ? 0.055 : 0.06}
        formDuration={3}
        delay={0.5}
        textOptions={
          mobile
            ? { fontSize: 120, step: 6, scale: 0.012, depth: 0.2 }
            : { fontSize: 160, step: 4, scale: 0.013, depth: 0.25 }
        }
      />

      <GentleDrift />

      <EffectComposer>
        <Bloom
          intensity={mobile ? 0.9 : 1.25}
          luminanceThreshold={0.12}
          luminanceSmoothing={0.9}
          mipmapBlur
          radius={0.75}
        />
        <Vignette eskil={false} offset={0.2} darkness={0.9} />
      </EffectComposer>
    </Canvas>
  );
}
