"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { useIsMobile, usePrefersReducedMotion, useMounted } from "@/lib/hooks";
import { couple, hero, relationship } from "@/data/content";
import { scrollToTarget } from "@/lib/lenis";
import StarButton from "@/components/ui/StarButton";
import TypewriterText from "@/components/ui/TypewriterText";

// O 3D fica fora do SSR e em chunk separado (carrega só no cliente).
const HeroCanvas = dynamic(() => import("@/components/three/HeroCanvas"), {
  ssr: false,
});

export default function Hero() {
  const reduced = usePrefersReducedMotion();
  const mobile = useIsMobile();
  const mounted = useMounted();
  const [traveling, setTraveling] = useState(false);

  const showCanvas = mounted && !reduced;

  const startJourney = () => {
    if (showCanvas) {
      // dispara o zoom da câmera, depois rola suave para a intro
      setTraveling(true);
      window.setTimeout(() => scrollToTarget("#intro"), 350);
    } else {
      scrollToTarget("#intro");
    }
  };

  return (
    <section id="hero" className="relative h-[100svh] w-full overflow-hidden">
      {showCanvas && (
        <div className="absolute inset-0">
          <HeroCanvas traveling={traveling} mobile={mobile} />
        </div>
      )}

      {/* Fade do campo de estrelas para a cor do corpo — sem emenda no scroll. */}
      {showCanvas && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-48 bg-gradient-to-b from-transparent to-night sm:h-64"
        />
      )}

      <div
        className={`relative z-10 flex h-full flex-col items-center px-6 text-center ${
          showCanvas ? "justify-end pb-[14vh]" : "justify-center"
        }`}
      >
        {/* Nomes em HTML só no fallback (sem 3D). Com 3D, os nomes são as partículas. */}
        {!showCanvas && (
          <h1 className="font-serif text-5xl leading-tight text-starlight text-glow sm:text-6xl">
            {couple.person1}
            <span className="mx-3 font-script text-coral">&amp;</span>
            {couple.person2}
          </h1>
        )}

        <TypewriterText
          text={hero.tagline}
          reduced={reduced}
          delay={showCanvas ? 1.8 : 0.3}
          className={`font-serif text-2xl tracking-wide text-starlight/90 text-glow sm:text-3xl ${
            showCanvas ? "" : "mt-6"
          }`}
        />

        <p className="mt-4 font-sans text-xs uppercase tracking-[0.35em] text-starlight/45">
          desde {relationship.startDate}
        </p>

        {!traveling && (
          <StarButton onClick={startJourney} className="mt-10">
            {hero.cta}
          </StarButton>
        )}

        {!traveling && (
          <div aria-hidden className="mt-12 animate-bounce text-lg text-starlight/40">
            ↓
          </div>
        )}
      </div>
    </section>
  );
}
