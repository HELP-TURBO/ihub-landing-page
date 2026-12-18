import { rodape, type Foco } from "@/lib/conteudo";
import { site } from "@/lib/site";
import { LinkWhatsapp } from "./BotaoWhatsapp";
import { BotaoPreferenciasCookies } from "./Consentimento";
import { LinkDocumento } from "./LinkDocumento";

const LINK =
  "inline-flex min-h-11 items-center text-white underline decoration-white/40 underline-offset-4 hover:decoration-white";

export function Rodape({ foco }: { foco: Foco }) {
  return (
    <footer className="sobre-noite bg-noite pb-[calc(7.5rem+env(safe-area-inset-bottom))] text-[0.9375rem] text-nevoa md:pb-12">
      <div className="conteudo">
        <div className="grid gap-6 border-t border-marinho-2 pt-9 md:grid-cols-2 md:pt-12 lg:grid-cols-[4fr_5fr_3fr] lg:gap-12">
          <div>
            <img src="/brand/logo-ihub-branca.svg" alt={site.nome} width={120} height={62} loading="lazy" />
            <p className="mt-4 max-w-[28ch]">{site.slogan}</p>
          </div>
          <address className="not-italic">
            <p className="text-white">{site.razaoSocial}</p>
            {site.cnpj && (
              <p>
                {rodape.cnpj} {site.cnpj}
              </p>
            )}
            <p className="mt-2 max-w-[44ch]">{rodape.endereco}</p>
          </address>
          <ul>
            <li>
              {rodape.whatsapp}{" "}
              <LinkWhatsapp origem="geral" foco={foco} posicao="rodape" className={LINK}>
                {site.whatsappExibicao}
              </LinkWhatsapp>
            </li>
            <li>
              <LinkDocumento documento="privacidade" className={LINK}>
                {rodape.privacidade}
              </LinkDocumento>
            </li>
            <li>
              <LinkDocumento documento="termos" className={LINK}>
                {rodape.termos}
              </LinkDocumento>
            </li>
            <BotaoPreferenciasCookies className={LINK}>{rodape.cookies}</BotaoPreferenciasCookies>
          </ul>
        </div>
        <p className="mt-6 max-w-[80ch] md:mt-10">{rodape.aviso}</p>
      </div>
    </footer>
  );
}
