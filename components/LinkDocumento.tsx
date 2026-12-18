"use client";

import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { obterLenis } from "@/lib/lenis";
import { IconeFechar } from "./icones";
import { PoliticaPrivacidade } from "./legal/PoliticaPrivacidade";
import { TermosUso } from "./legal/TermosUso";

const DOCUMENTOS = {
  privacidade: { href: "/politica-de-privacidade", titulo: "Política de privacidade", Conteudo: PoliticaPrivacidade },
  termos: { href: "/termos-de-uso", titulo: "Termos de uso", Conteudo: TermosUso },
};

type Props = { documento: keyof typeof DOCUMENTOS; className?: string; children: ReactNode };

/**
 * Link para a página legal. Clique simples abre o texto numa janela sobre a
 * página (sem sair da landing); Ctrl/Cmd/Shift + clique abre a página normal.
 * A janela é montada no <body> (portal), então o link pode ficar dentro de
 * um parágrafo sem gerar HTML inválido.
 */
export function LinkDocumento({ documento, className, children }: Props) {
  const { href, titulo, Conteudo } = DOCUMENTOS[documento];
  const janela = useRef<HTMLDialogElement>(null);
  const [aberto, setAberto] = useState(false);

  useEffect(() => {
    if (!aberto) return;
    janela.current?.showModal();
    obterLenis()?.stop();
    return () => {
      obterLenis()?.start();
    };
  }, [aberto]);

  function abrir(e: MouseEvent<HTMLAnchorElement>) {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    setAberto(true);
  }

  // Fecha por qualquer caminho (botão, clique fora, Esc ou evento close).
  const fechar = () => setAberto(false);

  return (
    <>
      <a href={href} className={className} onClick={abrir}>
        {children}
      </a>
      {aberto &&
        createPortal(
          <dialog
            ref={janela}
            aria-label={titulo}
            onClose={fechar}
            onCancel={fechar}
            onClick={(e) => e.target === e.currentTarget && fechar()}
            className="janela m-auto h-[min(44rem,88dvh)] w-[min(46rem,calc(100vw-1.5rem))] overflow-hidden rounded-foto bg-creme p-0 text-marinho"
          >
            <div className="flex h-full flex-col">
              <div className="flex items-center justify-between border-b border-marinho/15 py-1.5 pr-2 pl-5">
                <p className="text-base font-semibold">{titulo}</p>
                <button
                  type="button"
                  aria-label="Fechar"
                  onClick={fechar}
                  className="grid size-11 cursor-pointer place-items-center rounded-full hover:bg-marinho/8"
                >
                  <IconeFechar className="size-6" />
                </button>
              </div>
              <div data-lenis-prevent className="flex-1 overflow-y-auto overscroll-contain px-5 pt-8 pb-10 sm:px-8">
                <Conteudo dentroDeJanela />
              </div>
            </div>
          </dialog>,
          document.body,
        )}
    </>
  );
}
