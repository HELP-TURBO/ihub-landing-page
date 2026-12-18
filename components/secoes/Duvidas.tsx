import { duvidas } from "@/lib/conteudo";
import { ItemDuvida } from "./ItemDuvida";
import { PADDING_SECAO, TITULO_SECAO } from "./estilos";

export function Duvidas() {
  return (
    <section id="duvidas" className={`bg-papel ${PADDING_SECAO}`}>
      <div className="conteudo lg:grid lg:grid-cols-12 lg:gap-12">
        <h2 className={`${TITULO_SECAO} lg:col-span-4`}>{duvidas.titulo}</h2>
        <div className="mt-6 border-t border-marinho/15 lg:col-span-8 lg:mt-0">
          {duvidas.itens.map((d) => (
            <ItemDuvida key={d.pergunta} pergunta={d.pergunta} resposta={d.resposta} />
          ))}
        </div>
      </div>
    </section>
  );
}
