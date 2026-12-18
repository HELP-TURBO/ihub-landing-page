import { cabecalho, type Foco } from "@/lib/conteudo";
import { BotaoWhatsapp } from "./BotaoWhatsapp";
import { IconeLocal } from "./icones";

export function Cabecalho({ foco }: { foco: Foco }) {
  return (
    <header className="sobre-noite sticky top-0 z-40 bg-noite text-white">
      <div className="conteudo flex h-16 items-center justify-between gap-2 min-[23.5rem]:gap-6">
        <a href="#top" aria-label={cabecalho.inicio} className="flex min-h-11 shrink-0 items-center">
          <img src="/brand/logo-ihub-branca.svg" alt="" width={96} height={50} className="w-21 min-[22.5rem]:w-24" />
        </a>
        <div className="flex items-center gap-6 text-[0.9375rem] text-nevoa">
          <p className="hidden items-center gap-1.5 md:flex">
            <IconeLocal className="size-4" />
            {cabecalho.local}
          </p>
          <p>
            <BotaoWhatsapp origem={foco} foco={foco} posicao="topo" tamanho="compacto">
              {cabecalho.botao}
            </BotaoWhatsapp>
          </p>
        </div>
      </div>
    </header>
  );
}
