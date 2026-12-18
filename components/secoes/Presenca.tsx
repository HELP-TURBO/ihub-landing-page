import { presenca } from "@/lib/conteudo";
import { MapaRotas } from "../icones";
import { Imagem } from "../Imagem";
import { PADDING_SECAO, TITULO_SECAO } from "./estilos";

function Texto({ titulo, linhas, texto }: { titulo: string; linhas: string[]; texto: string }) {
  return (
    <div className="flex flex-col justify-center p-5 sm:p-7 lg:justify-start lg:p-8 lg:pt-10 xl:pt-16">
      <h3 className="text-[1.75rem] font-bold xl:text-[2.125rem]">{titulo}</h3>
      <p className="mt-3 text-ardosia lg:mt-4">
        {linhas.map((linha) => (
          <span key={linha} className="block">
            {linha}
          </span>
        ))}
      </p>
      <p className="mt-3.5 border-t border-marinho/12 pt-3.5 lg:mt-5 lg:pt-5">{texto}</p>
    </div>
  );
}

export function Presenca() {
  return (
    <section className={`bg-creme ${PADDING_SECAO}`}>
      <div className="conteudo">
        <h2 className={`${TITULO_SECAO} max-w-[18ch]`}>{presenca.titulo}</h2>
        <div className="mt-7 grid gap-5 sm:mt-9 lg:mt-14 lg:grid-cols-2 lg:gap-6">
          <article className="grid overflow-hidden rounded-foto bg-papel sm:min-h-104 sm:grid-cols-2">
            <div className="relative aspect-4/3 sm:aspect-auto">
              <Imagem
                nome="fachada"
                sizes="(min-width: 1224px) 284px, (min-width: 1024px) 24vw, (min-width: 640px) 48vw, calc(100vw - 40px)"
                className="absolute inset-0 size-full object-cover object-[60%_38%] sm:object-[100%_35%]"
              />
            </div>
            <Texto {...presenca.perto} />
          </article>
          <article className="grid overflow-hidden rounded-foto bg-papel sm:min-h-104 sm:grid-cols-2">
            <div className="grid aspect-4/3 place-items-center bg-marinho bg-[radial-gradient(80%_60%_at_55%_45%,#2b3a68,transparent)] p-5 sm:order-last sm:aspect-auto">
              <MapaRotas className="relative w-full max-w-40 min-[22.5rem]:max-w-48 min-[30rem]:max-w-60 sm:max-w-76" />
            </div>
            <Texto {...presenca.longe} />
          </article>
        </div>
      </div>
    </section>
  );
}
