"use client";

import { useRef, useState, type MouseEvent } from "react";
import { IconeSetaBaixo } from "../icones";

const SUAVE = "cubic-bezier(0.2, 0.8, 0.2, 1)";

/**
 * Pergunta do FAQ com animação de entrada e saída.
 * Continua sendo um <details> nativo: funciona sem JavaScript e com a busca
 * do navegador (Ctrl+F abre a resposta). O JS só anima altura e opacidade.
 */
export function ItemDuvida({ pergunta, resposta }: { pergunta: string; resposta: string }) {
  const detalhes = useRef<HTMLDetailsElement>(null);
  const corpo = useRef<HTMLDivElement>(null);
  const animacao = useRef<Animation | null>(null);
  const [aberto, setAberto] = useState(false);

  function alternar(e: MouseEvent<HTMLElement>) {
    const d = detalhes.current;
    const c = corpo.current;
    if (!d || !c) return;
    e.preventDefault();

    const abrir = !aberto;
    setAberto(abrir);

    // Quem pede menos movimento no sistema: abre/fecha na hora.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      d.open = abrir;
      return;
    }

    // Se clicar no meio de uma animação, continua da altura atual.
    // Com o <details> fechado, alguns navegadores ainda medem o conteúdo: aí parte de 0.
    const alturaAtual = d.open ? c.getBoundingClientRect().height : 0;
    animacao.current?.cancel();

    if (abrir) {
      d.open = true;
      animacao.current = c.animate(
        [
          { height: `${alturaAtual}px`, opacity: 0, transform: "translateY(-6px)" },
          { height: `${c.scrollHeight}px`, opacity: 1, transform: "translateY(0)" },
        ],
        { duration: 420, easing: SUAVE },
      );
      animacao.current.onfinish = () => (animacao.current = null);
    } else {
      animacao.current = c.animate(
        [
          { height: `${alturaAtual}px`, opacity: 1, transform: "translateY(0)" },
          { height: "0px", opacity: 0, transform: "translateY(-6px)" },
        ],
        { duration: 300, easing: "cubic-bezier(0.4, 0, 0.2, 1)", fill: "forwards" },
      );
      animacao.current.onfinish = () => {
        d.open = false;
        animacao.current?.cancel();
        animacao.current = null;
      };
    }
  }

  return (
    <details
      ref={detalhes}
      className="duvida border-b border-marinho/15"
      // Mantém a seta em sincronia quando o navegador abre sozinho (ex.: Ctrl+F).
      onToggle={(e) => !animacao.current && setAberto(e.currentTarget.open)}
    >
      <summary
        onClick={alternar}
        className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-5 py-4 leading-snug font-semibold"
      >
        {pergunta}
        <IconeSetaBaixo
          className={`size-5 shrink-0 text-royal transition-transform duration-300 ease-out ${aberto ? "rotate-180" : ""}`}
        />
      </summary>
      <div ref={corpo} className="overflow-hidden">
        <p className="max-w-[62ch] pr-8 pb-6 text-ardosia">{resposta}</p>
      </div>
    </details>
  );
}
