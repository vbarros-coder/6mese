"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { timeline, type TimelineMarker } from "@/data/memories";
import { usePrefersReducedMotion } from "@/lib/hooks";
import PhotoPlaceholder from "@/components/ui/PhotoPlaceholder";

function Planet({ marker }: { marker: TimelineMarker }) {
  return (
    <div className="relative h-28 w-28 shrink-0 sm:h-36 sm:w-36">
      {/* halo */}
      <div
        className="absolute inset-0 rounded-full blur-2xl"
        style={{ background: marker.glow, opacity: 0.35 }}
      />
      {/* anel orbital com uma "lua" girando devagar */}
      <div className="absolute -inset-4 animate-orbit rounded-full border border-starlight/15">
        <div className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-starlight/80 shadow-[0_0_8px_rgba(220,230,255,0.9)]" />
      </div>
      {/* corpo do planeta */}
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background: `radial-gradient(circle at 30% 28%, ${marker.planetFrom}, ${marker.planetTo})`,
          boxShadow: `0 0 45px ${marker.glow}55, inset -8px -8px 28px rgba(0,0,0,0.55)`,
        }}
      />
    </div>
  );
}

function TimelineItem({ marker, index }: { marker: TimelineMarker; index: number }) {
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const even = index % 2 === 0;

  useEffect(() => {
    if (reduced || !ref.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        { opacity: 0, y: 70 },
        {
          opacity: 1,
          y: 0,
          duration: 1.1,
          ease: "power2.out",
          scrollTrigger: { trigger: ref.current, start: "top 82%" },
        },
      );
    }, ref);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <div
      ref={ref}
      className={`flex flex-col items-center gap-8 md:gap-16 ${
        even ? "md:flex-row" : "md:flex-row-reverse"
      }`}
    >
      <Planet marker={marker} />

      <div className="max-w-md text-center md:text-left">
        <p className="font-sans text-xs uppercase tracking-[0.3em] text-gold/85">
          {marker.date || "em breve"}
        </p>
        <h3 className="mt-2 font-serif text-2xl text-starlight text-glow sm:text-3xl">
          {marker.title}
        </h3>
        <div className="mx-auto mt-5 aspect-[4/3] w-full max-w-sm md:mx-0">
          <PhotoPlaceholder
            src={marker.photo}
            alt={marker.title}
            className="h-full w-full"
            sizes="(max-width: 768px) 80vw, 384px"
          />
        </div>
        <p className="mt-5 font-sans leading-relaxed text-starlight/70">
          {marker.text}
        </p>
      </div>
    </div>
  );
}

export default function Timeline() {
  return (
    <section
      id="timeline"
      className="relative mx-auto max-w-5xl px-6 py-28 sm:py-36"
    >
      <header className="mb-20 text-center">
        <p className="font-sans text-xs uppercase tracking-[0.4em] text-starlight/50">
          a viagem
        </p>
        <h2 className="mt-3 font-serif text-3xl text-starlight text-glow sm:text-4xl">
          pelos nossos planetas
        </h2>
      </header>

      <div className="flex flex-col gap-24 sm:gap-32">
        {timeline.map((marker, index) => (
          <TimelineItem key={marker.id} marker={marker} index={index} />
        ))}
      </div>
    </section>
  );
}
