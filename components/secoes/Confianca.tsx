import { confianca } from "@/lib/conteudo";
import { DesenhoBateria } from "../icones";
import { Imagem } from "../Imagem";
import { PADDING_SECAO, TITULO_CARTAO, TITULO_SECAO } from "./estilos";

const { atendimento, garantia, bateria } = confianca;

export function Confianca() {
  return (
    <section className={`bg-creme ${PADDING_SECAO}`}>
      <div className="conteudo">
        <h2 className={`${TITULO_SECAO} max-w-[26ch]`}>{confianca.titulo}</h2>
        <div className="mt-7 grid grid-cols-2 gap-3 sm:mt-9 sm:gap-4 lg:mt-14 lg:grid-cols-12 lg:gap-5">
          <figure className="relative col-span-2 overflow-hidden rounded-foto lg:col-span-5 lg:min-h-100">
            <Imagem
              nome="atendimento"
              sizes="(min-width: 1224px) 472px, (min-width: 1024px) 40vw, calc(100vw - 40px)"
              className="aspect-5/4 w-full object-cover object-[60%_20%] sm:aspect-16/10 lg:absolute lg:inset-0 lg:aspect-auto lg:h-full"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-noite via-noite/75 to-transparent px-6 pt-24 pb-6 text-white lg:px-8 lg:pb-8">
              <p className={`font-titulo leading-tight tracking-tight ${TITULO_CARTAO}`}>{atendimento.titulo}</p>
              <p className="mt-1.5 text-nevoa">{atendimento.texto}</p>
            </figcaption>
          </figure>

          <div className="sobe flex flex-col justify-between rounded-foto bg-ouro p-5 max-[22.5rem]:p-4 sm:p-6 lg:col-span-3 lg:p-7">
            <p className="font-titulo text-[8.5rem] leading-[0.78] font-bold tracking-[-0.06em] lg:text-[10.5rem]">
              {garantia.numero}
            </p>
            <div className="mt-6">
              <h3 className={`${TITULO_CARTAO} max-[22.5rem]:text-[1.125rem]`}>
                <span className="sr-only">{garantia.numero} </span>
                {garantia.titulo}
              </h3>
              <p className="mt-2 text-[0.9375rem] leading-snug">{garantia.texto}</p>
            </div>
          </div>

          <div className="sobe flex flex-col justify-between gap-8 rounded-foto bg-papel p-5 max-[22.5rem]:p-4 sm:p-6 lg:col-span-4 lg:p-7">
            <DesenhoBateria />
            <div>
              <h3 className={`${TITULO_CARTAO} max-[22.5rem]:text-[1.125rem]`}>{bateria.titulo}</h3>
              <p className="mt-2 text-[0.9375rem] leading-snug text-ardosia">{bateria.texto}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
