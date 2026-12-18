import { depoimentos, type Foco } from "@/lib/conteudo";
import { BotaoWhatsapp } from "../BotaoWhatsapp";
import { Estrelas, LogoGoogle } from "../icones";
import { CarrosselDepoimentos } from "./CarrosselDepoimentos";
import { PADDING_SECAO, TITULO_SECAO } from "./estilos";

type Depoimento = (typeof depoimentos.itens)[number];

function Cartao({ nome, cor, texto }: Depoimento) {
  return (
    <figure className="relative flex h-full flex-col rounded-foto bg-papel p-6 shadow-[0_1px_2px_rgb(10_17_45/0.06),0_18px_36px_-20px_rgb(10_17_45/0.22)] lg:p-7">
      <div className="flex items-center justify-between">
        <Estrelas className="h-5 text-estrela" />
        <span className="sr-only">{depoimentos.estrelas}</span>
        <LogoGoogle className="size-5" />
      </div>
      <blockquote className="mt-4 mb-7 text-base leading-relaxed lg:text-[1.0625rem]">“{texto}”</blockquote>
      <figcaption className="mt-auto flex items-center gap-3.5">
        <span
          aria-hidden="true"
          style={{ backgroundColor: cor }}
          className="grid size-12 shrink-0 place-items-center rounded-full text-[1.375rem] leading-none text-white"
        >
          {nome[0]}
        </span>
        <span className="min-w-0">
          <span className="block leading-tight font-semibold">{nome}</span>
          <span className="mt-0.5 block text-sm text-ardosia">{depoimentos.fonte}</span>
        </span>
      </figcaption>
    </figure>
  );
}

export function Depoimentos({ foco }: { foco: Foco }) {
  return (
    <section className={`bg-[#f4f5f8] ${PADDING_SECAO}`}>
      <div className="conteudo">
        <h2 className={`${TITULO_SECAO} max-w-[20ch]`}>{depoimentos.titulo}</h2>
        <div className="mt-7 grid gap-5 sm:mt-9 md:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          <div className="sobre-noite flex flex-col rounded-foto bg-marinho bg-[radial-gradient(90%_70%_at_15%_0%,#2b3a68,transparent)] p-6 text-white lg:p-7">
            <div className="flex items-end gap-4">
              <p className="font-titulo text-[5.5rem] leading-[0.8] font-bold tracking-[-0.05em] lg:text-[6.5rem]">
                {depoimentos.nota}
              </p>
              <LogoGoogle className="mb-1 size-8" />
            </div>
            <Estrelas className="mt-6 h-7 self-start text-estrela" />
            <p className="mt-3 mb-7 text-nevoa">{depoimentos.total}</p>
            <BotaoWhatsapp origem="geral" foco={foco} posicao="depoimentos" className="mt-auto w-full">
              {depoimentos.botao}
            </BotaoWhatsapp>
          </div>

          <CarrosselDepoimentos rotulo={depoimentos.lista}>
            {depoimentos.itens.map((d) => (
              <li key={d.nome} className="w-[84%] shrink-0 snap-start sm:w-[60%] md:w-auto">
                <Cartao {...d} />
              </li>
            ))}
          </CarrosselDepoimentos>
        </div>
      </div>
    </section>
  );
}
