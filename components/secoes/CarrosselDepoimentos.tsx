"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { IconeSeta } from "../icones";

const BOTAO =
  "grid size-12 cursor-pointer place-items-center rounded-full bg-marinho text-white transition-[background-color,opacity] hover:bg-marinho-2 disabled:cursor-default disabled:opacity-30 disabled:hover:bg-marinho";

/**
 * Trilho horizontal das avaliações no celular e tablet, com setas que passam
 * um cartão por vez. A partir de md vira grade (as setas somem).
 */
export function CarrosselDepoimentos({ rotulo, children }: { rotulo: string; children: ReactNode }) {
  const id = useId();
  const trilho = useRef<HTMLUListElement>(null);
  const [limites, setLimites] = useState({ inicio: true, fim: false });

  useEffect(() => {
    const el = trilho.current;
    if (!el) return;
    let quadro = 0;
    const atualizar = () => {
      cancelAnimationFrame(quadro);
      quadro = requestAnimationFrame(() =>
        setLimites({
          inicio: el.scrollLeft <= 2,
          fim: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2,
        }),
      );
    };
    atualizar();
    el.addEventListener("scroll", atualizar, { passive: true });
    window.addEventListener("resize", atualizar);
    return () => {
      cancelAnimationFrame(quadro);
      el.removeEventListener("scroll", atualizar);
      window.removeEventListener("resize", atualizar);
    };
  }, []);

  function passar(direcao: 1 | -1) {
    const el = trilho.current;
    const cartao = el?.querySelector("li");
    if (!el || !cartao) return;
    const passo = cartao.getBoundingClientRect().width + parseFloat(getComputedStyle(el).columnGap || "0");
    const suave = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: direcao * passo, behavior: suave ? "smooth" : "auto" });
  }

  return (
    <div className="min-w-0 md:contents">
      <ul
        id={id}
        ref={trilho}
        aria-label={rotulo}
        tabIndex={0}
        data-lenis-prevent-horizontal
        className="trilho -mx-5 flex min-w-0 snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-8 max-md:-mb-8 md:contents"
      >
        {children}
      </ul>
      <div className="relative mt-5 flex justify-center gap-3 md:hidden">
        <button
          type="button"
          aria-label="Avaliação anterior"
          aria-controls={id}
          disabled={limites.inicio}
          onClick={() => passar(-1)}
          className={BOTAO}
        >
          <IconeSeta className="size-5 rotate-180" />
        </button>
        <button
          type="button"
          aria-label="Próxima avaliação"
          aria-controls={id}
          disabled={limites.fim}
          onClick={() => passar(1)}
          className={BOTAO}
        >
          <IconeSeta className="size-5" />
        </button>
      </div>
    </div>
  );
}
