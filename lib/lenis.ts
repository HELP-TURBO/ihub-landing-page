import type Lenis from "lenis";

/** Instância única do Lenis, para que outros componentes possam pausar a rolagem. */
let instancia: Lenis | null = null;

export const definirLenis = (lenis: Lenis | null) => {
  instancia = lenis;
};

export const obterLenis = () => instancia;
