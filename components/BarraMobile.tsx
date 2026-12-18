"use client";

import { useEffect, useState } from "react";
import { botaoBarraMobile, type Foco } from "@/lib/conteudo";
import { BotaoWhatsapp } from "./BotaoWhatsapp";
import { useConsentimento } from "./Consentimento";

const ALTURA_CABECALHO = 64;

/**
 * Botão fixo do WhatsApp no celular. Aparece quando o botão do topo sai da
 * tela e fica fixo daí para baixo, até o fim da página. O rodapé tem um
 * espaço extra no fim (pb em Rodape.tsx) para nada ficar escondido atrás dela.
 */
function passouDoHero(): boolean {
  if (window.innerWidth >= 768) return false;
  const zonaHero = document.querySelector("[data-zona-hero]");
  return !!zonaHero && zonaHero.getBoundingClientRect().bottom <= ALTURA_CABECALHO;
}

export function BarraMobile({ foco }: { foco: Foco }) {
  const { avisoAberto } = useConsentimento();
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    let quadro = 0;
    const atualizar = () => {
      cancelAnimationFrame(quadro);
      quadro = requestAnimationFrame(() => setVisivel(passouDoHero()));
    };
    atualizar();
    window.addEventListener("scroll", atualizar, { passive: true });
    window.addEventListener("resize", atualizar);
    return () => {
      cancelAnimationFrame(quadro);
      window.removeEventListener("scroll", atualizar);
      window.removeEventListener("resize", atualizar);
    };
  }, []);

  const mostrar = visivel && !avisoAberto;

  return (
    <div
      data-barra
      inert={!mostrar}
      aria-hidden={!mostrar}
      className={`sobre-noite fixed inset-x-0 bottom-0 z-30 bg-noite px-5 pt-3.5 pb-[calc(0.875rem+env(safe-area-inset-bottom))] shadow-[0_-8px_24px_rgb(7_10_19/0.18)] transition-[translate,visibility] duration-300 ease-out motion-reduce:transition-none md:hidden ${
        mostrar ? "visible translate-y-0" : "invisible translate-y-full"
      }`}
    >
      <BotaoWhatsapp origem={foco} foco={foco} posicao="barra_mobile" className="w-full">
        {botaoBarraMobile}
      </BotaoWhatsapp>
    </div>
  );
}
