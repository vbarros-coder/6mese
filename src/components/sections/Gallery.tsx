"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { gallery, type GalleryPhoto } from "@/data/memories";
import { usePrefersReducedMotion, useIsMobile } from "@/lib/hooks";
import PhotoPlaceholder from "@/components/ui/PhotoPlaceholder";

// Posições do "espalhado" no desktop (left fica entre ~8% e ~62% para não vazar).
const SCATTER = [
  { top: "2%", left: "9%", rot: -6 },
  { top: "15%", left: "57%", rot: 5 },
  { top: "32%", left: "24%", rot: -3 },
  { top: "47%", left: "60%", rot: 7 },
  { top: "63%", left: "11%", rot: 4 },
  { top: "78%", left: "52%", rot: -5 },
];

function FloatingPhoto({
  photo,
  index,
  mobile,
  reduced,
}: {
  photo: GalleryPhoto;
  index: number;
  mobile: boolean;
  reduced: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (reduced || !ref.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        { opacity: 0, scale: 0.85, y: 40 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: { trigger: ref.current, start: "top 88%" },
        },
      );
    }, ref);
    return () => ctx.revert();
  }, [reduced]);

  const scatter = SCATTER[index % SCATTER.length];

  // Cada camada cuida de UMA fonte de transform (sem brigas):
  //  - externa: posição + rotação (via a propriedade CSS `rotate`, não `transform`) + GSAP reveal
  //  - média: flutuação (animate-floaty, usa transform)
  //  - interna: zoom no hover/toque (usa transform)
  const outerStyle = mobile
    ? undefined
    : {
        top: scatter.top,
        left: scatter.left,
        rotate: `${scatter.rot}deg`,
      };

  return (
    <div
      ref={ref}
      onClick={() => setActive((a) => !a)}
      className={`group cursor-pointer ${
        mobile ? "relative w-60" : "absolute w-[clamp(150px,22vw,240px)]"
      }`}
      style={outerStyle}
    >
      <div
        className={!reduced ? "animate-floaty" : ""}
        style={{ animationDelay: `${(index % 6) * 0.7}s` }}
      >
        <div
          className={`relative transition-transform duration-500 will-change-transform ${
            active ? "scale-105" : ""
          } group-hover:scale-105`}
        >
          <div className="aspect-[3/4] w-full ring-1 ring-white/10 transition-shadow duration-500 group-hover:shadow-[0_0_40px_rgba(255,126,157,0.25)]">
            <PhotoPlaceholder
              src={photo.photo}
              alt={photo.caption}
              className="h-full w-full"
              sizes="(max-width: 768px) 60vw, 240px"
            />
          </div>
          <div
            className={`pointer-events-none absolute inset-x-0 bottom-0 rounded-b-2xl bg-gradient-to-t from-night/90 to-transparent p-3 text-center transition-opacity duration-500 ${
              active ? "opacity-100" : "opacity-0"
            } group-hover:opacity-100`}
          >
            <span className="font-script text-lg text-coral">
              {photo.caption}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Gallery() {
  const reduced = usePrefersReducedMotion();
  const mobile = useIsMobile();

  return (
    <section id="gallery" className="relative px-6 py-28 sm:py-36">
      <header className="mb-16 text-center">
        <p className="font-sans text-xs uppercase tracking-[0.4em] text-starlight/50">
          memórias
        </p>
        <h2 className="mt-3 font-serif text-3xl text-starlight text-glow sm:text-4xl">
          flutuando no nosso céu
        </h2>
        <p className="mt-4 font-sans text-sm text-starlight/45">
          {mobile ? "toque" : "passe o mouse"} numa foto para ver de perto
        </p>
      </header>

      {mobile ? (
        <div className="flex flex-col items-center gap-12">
          {gallery.map((photo, index) => (
            <div
              key={photo.id}
              className={index % 2 === 0 ? "self-start ml-4" : "self-end mr-4"}
            >
              <FloatingPhoto
                photo={photo}
                index={index}
                mobile={mobile}
                reduced={reduced}
              />
            </div>
          ))}
        </div>
      ) : (
        <div className="relative mx-auto h-[1600px] max-w-5xl">
          {gallery.map((photo, index) => (
            <FloatingPhoto
              key={photo.id}
              photo={photo}
              index={index}
              mobile={mobile}
              reduced={reduced}
            />
          ))}
        </div>
      )}
    </section>
  );
}
