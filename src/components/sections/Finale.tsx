"use client";

import dynamic from "next/dynamic";
import { useIsMobile, usePrefersReducedMotion, useMounted } from "@/lib/hooks";
import { finale, relationship } from "@/data/content";
import { scrollToTop } from "@/lib/lenis";
import StarButton from "@/components/ui/StarButton";

const FinaleCanvas = dynamic(() => import("@/components/three/FinaleCanvas"), {
  ssr: false,
});

export default function Finale() {
  const reduced = usePrefersReducedMotion();
  const mobile = useIsMobile();
  const mounted = useMounted();
  const showCanvas = mounted && !reduced;

  return (
    <section id="finale" className="relative h-[100svh] w-full overflow-hidden">
      {showCanvas && (
        <div className="absolute inset-0">
          <FinaleCanvas mobile={mobile} />
        </div>
      )}

      {/* Fade da cor do corpo para o campo de estrelas do finale — sem emenda. */}
      {showCanvas && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 z-[5] h-48 bg-gradient-to-b from-night to-transparent sm:h-64"
        />
      )}

      <div
        className={`relative z-10 flex h-full flex-col items-center px-6 text-center ${
          showCanvas ? "justify-end pb-[16vh]" : "justify-center"
        }`}
      >
        <p className="font-sans text-xs uppercase tracking-[0.4em] text-starlight/50">
          {finale.kicker}
        </p>

        {/* Sem 3D, a data aparece em HTML. Com 3D, ela é formada pelas estrelas. */}
        {!showCanvas && (
          <p className="mt-4 font-serif text-4xl text-gold text-glow-gold sm:text-5xl">
            {relationship.startDateStars}
          </p>
        )}

        <div aria-hidden className="my-6 animate-twinkle text-2xl text-coral">
          ♥
        </div>

        <StarButton onClick={scrollToTop}>{finale.restart}</StarButton>
      </div>
    </section>
  );
}
