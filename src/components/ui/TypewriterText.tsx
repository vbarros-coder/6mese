"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

interface TypewriterTextProps {
  text: string;
  className?: string;
  /** Atraso (s) antes de iniciar a revelação. */
  delay?: number;
  /** Se true, mostra tudo de uma vez (prefers-reduced-motion). */
  reduced?: boolean;
}

/** Revela a frase letra por letra com um leve desfoque que some. */
export default function TypewriterText({
  text,
  className = "",
  delay = 1,
  reduced = false,
}: TypewriterTextProps) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (reduced || !ref.current) return;
    const letters = ref.current.querySelectorAll<HTMLElement>("[data-letter]");
    const ctx = gsap.context(() => {
      gsap.fromTo(
        letters,
        { opacity: 0, y: 10, filter: "blur(6px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          stagger: 0.045,
          duration: 0.5,
          ease: "power2.out",
          delay,
        },
      );
    }, ref);
    return () => ctx.revert();
  }, [reduced, delay, text]);

  return (
    <p ref={ref} className={className} aria-label={text}>
      {text.split("").map((ch, i) => (
        <span
          key={`${ch}-${i}`}
          data-letter
          aria-hidden
          className="inline-block whitespace-pre"
        >
          {ch}
        </span>
      ))}
    </p>
  );
}
