import { fotoAparelho, troca, type Foco } from "@/lib/conteudo";
import { BotaoWhatsapp } from "../BotaoWhatsapp";
import { SetaCaminho } from "../icones";
import { FotoAparelho, Imagem } from "../Imagem";
import { TITULO_SECAO, PADDING_SECAO } from "./estilos";

const Legenda = ({ titulo, texto, className = "" }: { titulo: string; texto: string; className?: string }) => (
  <p className="mt-4 text-center">
    <span
      className={`block font-titulo text-base leading-tight font-semibold tracking-[-0.01em] sm:text-[1.3125rem] ${className}`}
    >
      {titulo}
    </span>
    <span className="mt-1 block text-sm leading-snug text-nevoa">{texto}</span>
  </p>
);

export function Troca({ foco }: { foco: Foco }) {
  return (
    <section className={`bg-creme ${PADDING_SECAO}`}>
      <div className="conteudo">
        <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-12">
          <h2 className={`${TITULO_SECAO} lg:col-span-6`}>{troca.titulo}</h2>
          <p className="max-w-[52ch] text-ardosia lg:col-span-6">{troca.texto}</p>
        </div>

        <div className="mt-7 grid gap-5 sm:mt-9 lg:mt-14 lg:grid-cols-2 lg:gap-6">
          <Imagem
            nome="negociacao"
            sizes="(min-width: 1224px) 568px, (min-width: 1024px) 48vw, calc(100vw - 40px)"
            className="hidden w-full rounded-foto object-cover object-[50%_64%] sm:block sm:aspect-16/10 lg:aspect-auto lg:h-[35rem]"
          />
          <div className="sobre-noite flex flex-col rounded-foto bg-marinho bg-[radial-gradient(55%_60%_at_78%_32%,#33457a,transparent)] p-5 text-white sm:p-7 lg:p-9">
            <ol className="my-auto grid grid-cols-[minmax(0,1fr)_4.5rem_minmax(0,1fr)] items-end gap-x-1 min-[22.5rem]:grid-cols-[minmax(0,1fr)_5.5rem_minmax(0,1fr)] sm:grid-cols-[1fr_9rem_1fr] sm:gap-x-4">
              <li className="flex flex-col items-center">
                <FotoAparelho src={fotoAparelho("iPhone 12")} className="h-36 opacity-85 sm:h-56" />
                <Legenda {...troca.hoje} />
              </li>
              <li className="mb-30 text-center sm:mb-36">
                <span className="block font-titulo text-[0.9375rem] leading-tight font-semibold sm:text-base">
                  {troca.diferenca.titulo}
                </span>
                <SetaCaminho />
                <span className="block text-[0.8125rem] leading-snug text-balance text-nevoa sm:text-sm">
                  {troca.diferenca.texto}
                </span>
              </li>
              <li className="flex flex-col items-center">
                <FotoAparelho src={fotoAparelho("iPhone 17 Pro")} className="h-48 sm:h-74" />
                <Legenda {...troca.novo} className="text-ouro" />
              </li>
            </ol>
            <BotaoWhatsapp origem="troca" foco={foco} posicao="possibilidade" className="mt-7 w-full">
              {troca.botao}
            </BotaoWhatsapp>
          </div>
        </div>
      </div>
    </section>
  );
}
