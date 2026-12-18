"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { definirLenis } from "@/lib/lenis";

/** Rolagem suave com Lenis. Desligada para quem pede menos movimento no sistema. */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.1,
      // Links internos (#...) rolam suavemente, descontando o cabeçalho fixo.
      anchors: { offset: -80 },
      // Áreas com rolagem própria (janela da política, carrossel) rolam normalmente.
      allowNestedScroll: true,
      stopInertiaOnNavigate: true,
    });
    definirLenis(lenis);

    return () => {
      definirLenis(null);
      lenis.destroy();
    };
  }, []);

  return null;
}
