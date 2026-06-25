"use client";

import Image from "next/image";
import { useAvailablePhotos } from "@/components/PhotosProvider";

interface PhotoPlaceholderProps {
  src: string;
  alt: string;
  /** Classe do container (defina o tamanho/aspect aqui). */
  className?: string;
  sizes?: string;
  rounded?: string;
}

/**
 * Mostra a foto se ela existir em /public/photos (verificado no build), senão
 * um placeholder rotulado. Nunca faz request de arquivo inexistente -> console limpo.
 */
export default function PhotoPlaceholder({
  src,
  alt,
  className = "",
  sizes = "(max-width: 768px) 80vw, 360px",
  rounded = "rounded-2xl",
}: PhotoPlaceholderProps) {
  const available = useAvailablePhotos();
  const exists = available.has(src);
  const filename = src.split("/").pop() ?? src;

  return (
    <div className={`relative overflow-hidden ${rounded} ${className}`}>
      {exists ? (
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
      ) : (
        <div
          className={`flex h-full w-full flex-col items-center justify-center gap-2 border border-dashed border-starlight/30 bg-white/[0.03] p-4 text-center ${rounded}`}
        >
          <span aria-hidden className="text-2xl text-starlight/40">
            ✦
          </span>
          <span className="font-sans text-[11px] tracking-wide text-starlight/55">
            foto aqui
          </span>
          <code className="rounded bg-white/5 px-2 py-0.5 font-mono text-[10px] text-starlight/45">
            {filename}
          </code>
        </div>
      )}
    </div>
  );
}
