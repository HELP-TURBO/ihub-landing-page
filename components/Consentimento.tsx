"use client";

import { createContext, use, useState, useSyncExternalStore, type ReactNode } from "react";
import { avisoCookies } from "@/lib/conteudo";
import { lerConsentimento, observarConsentimento, salvarConsentimento, type Escolha } from "@/lib/rastreamento";
import { gtmAtivo } from "@/lib/site";
import { LinkDocumento } from "./LinkDocumento";

type Contexto = { avisoAberto: boolean; abrirAviso: () => void; fecharAviso: () => void };

const ContextoConsentimento = createContext<Contexto>({
  avisoAberto: false,
  abrirAviso: () => {},
  fecharAviso: () => {},
});

export const useConsentimento = () => use(ContextoConsentimento);

export function ProvedorConsentimento({ children }: { children: ReactNode }) {
  // "servidor" no HTML estático; no navegador, a escolha salva (ou "nenhuma").
  const escolha = useSyncExternalStore(
    observarConsentimento,
    () => lerConsentimento() ?? "nenhuma",
    () => "servidor",
  );
  const [reaberto, setReaberto] = useState(false);
  const avisoAberto = gtmAtivo && escolha !== "servidor" && (escolha === "nenhuma" || reaberto);

  return (
    <ContextoConsentimento
      value={{ avisoAberto, abrirAviso: () => setReaberto(true), fecharAviso: () => setReaberto(false) }}
    >
      {children}
      {avisoAberto && <AvisoCookies />}
    </ContextoConsentimento>
  );
}

const BOTAO =
  "min-h-11 flex-1 cursor-pointer rounded-botao border border-marinho px-5 text-[0.9375rem] font-semibold text-marinho hover:bg-marinho/5 sm:flex-none sm:min-w-32";

function AvisoCookies() {
  const { fecharAviso } = useConsentimento();
  const escolher = (escolha: Escolha) => {
    salvarConsentimento(escolha);
    fecharAviso();
  };

  return (
    <>
      <div aria-hidden="true" className="h-36 bg-noite sm:h-20" />
      <section
        data-aviso
        aria-label={avisoCookies.titulo}
        className="fixed inset-x-0 bottom-0 z-30 border-t border-marinho/15 bg-papel pt-3.5 pb-[calc(0.875rem+env(safe-area-inset-bottom))]"
      >
        <div className="conteudo flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[0.9375rem] leading-snug">
            {avisoCookies.texto}{" "}
            <LinkDocumento documento="privacidade" className="text-royal underline underline-offset-4">
              {avisoCookies.politica}
            </LinkDocumento>
          </p>
          <div className="flex shrink-0 gap-3">
            <button type="button" className={BOTAO} onClick={() => escolher("recusado")}>
              {avisoCookies.recusar}
            </button>
            <button type="button" className={BOTAO} onClick={() => escolher("aceito")}>
              {avisoCookies.aceitar}
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

/** Botão do rodapé para reabrir o aviso (só aparece com a medição ativa). */
export function BotaoPreferenciasCookies({ className, children }: { className: string; children: ReactNode }) {
  const { abrirAviso } = useConsentimento();
  if (!gtmAtivo) return null;
  return (
    <li>
      <button type="button" onClick={abrirAviso} className={`${className} cursor-pointer`}>
        {children}
      </button>
    </li>
  );
}
