import { ctaFinal, type Foco } from "@/lib/conteudo";
import { BotaoWhatsapp } from "../BotaoWhatsapp";
import { Imagem } from "../Imagem";
import { TITULO_SECAO } from "./estilos";

export function CtaFinal({ foco }: { foco: Foco }) {
  return (
    <section className="sobre-noite relative overflow-hidden bg-noite text-white">
      <div className="relative md:absolute md:inset-y-0 md:right-0 md:w-[62%]">
        <Imagem
          nome="iphones-caixas"
          sizes="(min-width: 768px) 70vw, 130vw"
          className="aspect-3/2 w-full object-cover object-[56%_50%] md:aspect-auto md:h-full"
        />
        <div className="absolute inset-0 bg-linear-to-t from-noite to-transparent to-35% md:bg-linear-to-r md:to-45%" />
      </div>
      <div className="conteudo relative">
        <div className="-mt-6 pb-12 md:mt-0 md:w-1/2 md:py-26 md:pr-8 lg:py-36 lg:pr-12">
          <h2 className={TITULO_SECAO}>{ctaFinal.titulo}</h2>
          <p className="mt-5 max-w-[48ch] text-nevoa md:max-w-[30ch] lg:max-w-[40ch]">{ctaFinal.texto}</p>
          <p className="mt-8">
            <BotaoWhatsapp
              origem={foco}
              foco={foco}
              posicao="cta_final"
              tamanho="grande"
              className="w-full sm:w-auto sm:min-w-76"
            >
              {ctaFinal.botao}
            </BotaoWhatsapp>
          </p>
        </div>
      </div>
    </section>
  );
}
