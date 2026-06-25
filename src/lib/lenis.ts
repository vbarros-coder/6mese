import type Lenis from "lenis";

/**
 * Guarda a instância única do Lenis para que botões (hero / finale)
 * possam pedir scroll suave. Se o Lenis não existir (ex.: prefers-reduced-motion),
 * cai no scroll nativo do navegador.
 */
let lenisInstance: Lenis | null = null;

export function setLenis(instance: Lenis | null): void {
  lenisInstance = instance;
}

export function scrollToTarget(target: string | HTMLElement, offset = 0): void {
  if (lenisInstance) {
    lenisInstance.scrollTo(target, { offset, duration: 2 });
    return;
  }
  const el =
    typeof target === "string" ? document.querySelector<HTMLElement>(target) : target;
  if (el) {
    const top = el.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({ top, behavior: "smooth" });
  }
}

export function scrollToTop(): void {
  if (lenisInstance) {
    lenisInstance.scrollTo(0, { duration: 2.4 });
    return;
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}
