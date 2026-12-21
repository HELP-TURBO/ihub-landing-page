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
  "min-h-12 w-full cursor-pointer rounded-botao px-5 text-[0.9375rem] font-semibold transition-colors md:min-h-11 md:w-auto md:min-w-32";
const BOTAO_RECUSAR = `${BOTAO} border border-marinho text-marinho hover:bg-marinho/5`;
// Mesmas cores dos botões de WhatsApp (CORES.ouro em BotaoWhatsapp.tsx).
const BOTAO_ACEITAR = `${BOTAO} bg-ouro text-marinho hover:bg-ouro-claro`;

/**
 * Tarja fixa no rodapé da tela. Enquanto está aberta, a BarraMobile (botão fixo
 * do WhatsApp) fica escondida para as duas não se sobreporem.
 */
function AvisoCookies() {
  const { fecharAviso } = useConsentimento();
  const escolher = (escolha: Escolha) => {
    salvarConsentimento(escolha);
    fecharAviso();
  };

  return (
    <>
      <div aria-hidden="true" className="h-44 bg-noite md:h-24" />
      <section
        data-aviso
        aria-label={avisoCookies.titulo}
        className="fixed inset-x-0 bottom-0 z-30 border-t border-marinho/15 bg-papel pt-4 pb-[calc(1rem+env(safe-area-inset-bottom))]"
      >
        <div className="conteudo flex flex-col gap-3.5 md:flex-row md:items-center md:justify-between md:gap-8">
          <p className="text-[0.9375rem] leading-snug">
            {avisoCookies.texto}{" "}
            <LinkDocumento documento="privacidade" className="text-royal underline underline-offset-4">
              {avisoCookies.politica}
            </LinkDocumento>
          </p>
          <div className="flex shrink-0 flex-col-reverse gap-2.5 md:flex-row md:gap-3">
            <button type="button" className={BOTAO_RECUSAR} onClick={() => escolher("recusado")}>
              {avisoCookies.recusar}
            </button>
            <button type="button" className={BOTAO_ACEITAR} onClick={() => escolher("aceito")}>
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
