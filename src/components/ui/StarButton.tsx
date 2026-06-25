"use client";

interface StarButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}

/** Botão com brilho coral suave no hover (microinteração divertida). */
export default function StarButton({ children, onClick, className = "" }: StarButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group relative inline-flex items-center gap-2 rounded-full border border-starlight/25 bg-white/5 px-7 py-3 font-sans text-sm lowercase tracking-[0.2em] text-starlight backdrop-blur-sm transition-all duration-500 hover:border-coral/60 hover:bg-coral/10 hover:text-white hover:shadow-[0_0_30px_rgba(255,126,157,0.35)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral/70 ${className}`}
    >
      <span>{children}</span>
      <span
        aria-hidden
        className="transition-transform duration-500 group-hover:translate-x-1"
      >
        →
      </span>
    </button>
  );
}
