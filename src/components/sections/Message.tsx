"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { messageLines } from "@/data/message";
import { usePrefersReducedMotion } from "@/lib/hooks";

export default function Message() {
  const reduced = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (reduced || !sectionRef.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const lines = gsap.utils.toArray<HTMLElement>("[data-line]");
      gsap.fromTo(
        lines,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: "power2.out",
          stagger: 0.5,
          scrollTrigger: { trigger: sectionRef.current, start: "top 65%" },
        },
      );
    }, sectionRef);
    return () => ctx.revert();
  }, [reduced]);

  const lastIndex = messageLines.length - 1;

  return (
    <section
      ref={sectionRef}
      id="message"
      className="relative mx-auto max-w-2xl px-6 py-32 sm:py-44"
    >
      <div className="flex flex-col gap-7 text-center">
        {messageLines.map((line, i) => (
          <p
            key={i}
            data-line
            className={`font-serif leading-relaxed ${
              i === lastIndex
                ? "text-2xl text-gold text-glow-gold sm:text-3xl"
                : "text-xl text-starlight/85 sm:text-2xl"
            }`}
          >
            {line}
          </p>
        ))}
      </div>
    </section>
  );
}
