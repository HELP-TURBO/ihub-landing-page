import { opcoes, type Foco } from "@/lib/conteudo";
import { BotaoWhatsapp } from "../BotaoWhatsapp";
import { Imagem } from "../Imagem";
import { PADDING_SECAO, TITULO_SECAO } from "./estilos";

export function Opcoes({ foco }: { foco: Foco }) {
  return (
    <section className={`bg-papel ${PADDING_SECAO}`}>
      <div className="conteudo">
        <h2 className={`${TITULO_SECAO} max-w-[24ch]`}>{opcoes.titulo}</h2>
        <div className="mt-7 grid gap-5 sm:mt-9 md:grid-cols-2 lg:mt-14 lg:gap-6">
          {opcoes.itens.map((item) => (
            <article
              key={item.nome}
              className="sobre-noite group/cartao flex flex-col overflow-hidden rounded-foto bg-noite text-white"
            >
              <div className="relative overflow-hidden">
                <Imagem
                  nome={item.nome}
                  sizes="(min-width: 1224px) 568px, (min-width: 768px) 48vw, calc(100vw - 40px)"
                  className={`aspect-3/2 w-full object-cover transition-transform duration-700 ease-out group-hover/cartao:scale-[1.03] sm:aspect-4/3 lg:aspect-6/5 ${item.foco}`}
                />
                <div className="absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-noite via-noite/70 to-transparent" />
              </div>
              <div className="relative -mt-16 flex flex-1 flex-col px-5 pb-5 sm:px-7 sm:pb-7">
                <h3 className="text-[2rem] font-bold lg:text-[2.5rem]">{item.titulo}</h3>
                <p className="mt-2.5 max-w-[40ch] text-nevoa md:min-h-[2lh]">{item.texto}</p>
                <BotaoWhatsapp origem={item.origem} foco={foco} posicao="opcoes" className="mt-6 w-full">
                  {item.botao}
                </BotaoWhatsapp>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
