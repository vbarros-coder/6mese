"use client";

import { useEffect, useRef } from "react";
import { Canvas, useThree, useFrame } from "@react-three/fiber";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import gsap from "gsap";
import Starfield from "./Starfield";
import ParticleText from "./ParticleText";
import { coupleParticleText } from "@/data/content";

/** Parallax suave com o ponteiro + zoom "pra dentro do espaço" ao iniciar a viagem. */
function CameraRig({ traveling, mobile }: { traveling: boolean; mobile: boolean }) {
  const { camera } = useThree();
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (mobile) return;
    const onMove = (e: PointerEvent) => {
      pointer.current.x = e.clientX / window.innerWidth - 0.5;
      pointer.current.y = e.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [mobile]);

  useEffect(() => {
    if (traveling) {
      gsap.to(camera.position, { z: 0.4, duration: 1.6, ease: "power2.inOut" });
    }
  }, [traveling, camera]);

  useFrame(() => {
    if (traveling) return;
    const tx = pointer.current.x * 0.8;
    const ty = -pointer.current.y * 0.5;
    camera.position.x += (tx - camera.position.x) * 0.04;
    camera.position.y += (ty - camera.position.y) * 0.04;
    camera.lookAt(0, 0, 0);
  });

  return null;
}

interface HeroCanvasProps {
  traveling: boolean;
  mobile: boolean;
}

export default function HeroCanvas({ traveling, mobile }: HeroCanvasProps) {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 60 }}
      dpr={mobile ? [1, 1.5] : [1, 2]}
      gl={{ antialias: !mobile, powerPreference: "high-performance" }}
    >
      <color attach="background" args={["#070A1E"]} />

      <Starfield
        count={mobile ? 1400 : 4200}
        radius={60}
        rotationSpeed={0.012}
        color="#DCE6FF"
        size={0.32}
      />
      {/* camada esparsa dourada para os destaques quentes */}
      <Starfield
        count={mobile ? 100 : 280}
        radius={48}
        rotationSpeed={0.02}
        color="#F6CE7B"
        size={0.5}
        opacity={0.85}
      />

      <ParticleText
        text={coupleParticleText}
        color="#FDF6E3"
        size={mobile ? 0.05 : 0.055}
        textOptions={
          mobile
            ? { fontSize: 120, step: 7, scale: 0.011, depth: 0.2 }
            : { fontSize: 170, step: 4, scale: 0.012, depth: 0.25 }
        }
      />

      <CameraRig traveling={traveling} mobile={mobile} />

      <EffectComposer>
        <Bloom
          intensity={mobile ? 0.8 : 1.15}
          luminanceThreshold={0.15}
          luminanceSmoothing={0.9}
          mipmapBlur
          radius={0.7}
        />
        <Vignette eskil={false} offset={0.25} darkness={0.85} />
      </EffectComposer>
    </Canvas>
  );
}
