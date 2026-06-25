"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { intro } from "@/data/content";
import { usePrefersReducedMotion } from "@/lib/hooks";

/** Destaca palavras-chave ("você", "nós") com um detalhe em script/coral. */
function highlightKeywords(text: string) {
  const parts = text.split(/(vocês|você|nós)/gi);
  return parts.map((part, i) =>
    /^(vocês|você|nós)$/i.test(part) ? (
      <span key={i} className="font-script text-coral">
        {part}
      </span>
    ) : (
      <span key={i}>{part}</span>
    ),
  );
}

export default function Intro() {
  const reduced = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (reduced || !sectionRef.current || !textRef.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        textRef.current,
        { y: 80, opacity: 0 },
        {
          y: -40,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            end: "bottom 35%",
            scrub: true,
          },
        },
      );
    }, sectionRef);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      ref={sectionRef}
      id="intro"
      className="relative flex min-h-[80vh] items-center justify-center px-6 py-32"
    >
      <p
        ref={textRef}
        className="max-w-3xl text-center font-serif text-3xl leading-snug text-starlight/90 sm:text-4xl md:text-5xl"
      >
        {highlightKeywords(intro.text)}
      </p>
    </section>
  );
}
