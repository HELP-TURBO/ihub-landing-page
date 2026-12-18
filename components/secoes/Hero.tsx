import { preload } from "react-dom";
import { destaques, hero, heroNota, heroSobretitulo, type Foco } from "@/lib/conteudo";
import { BotaoWhatsapp } from "../BotaoWhatsapp";
import { desenhos } from "../icones";
import { Imagem, srcSetFoto } from "../Imagem";

const SIZES_HERO = "(min-width: 1224px) 705px, (min-width: 768px) 60vw, 100vw";

export function Hero({ foco }: { foco: Foco }) {
  const { titulo, texto, botao } = hero[foco];

  // A foto do topo é a maior da primeira dobra: começa a baixar junto com o HTML.
  preload("/img/hero-iphones-640.webp", {
    as: "image",
    imageSrcSet: srcSetFoto("hero-iphones"),
    imageSizes: SIZES_HERO,
    fetchPriority: "high",
  });

  return (
    <section className="sobre-noite brilho overflow-hidden bg-noite text-white">
      <div className="conteudo grid gap-x-8 pt-6 max-md:pb-8 md:grid-cols-12 md:pt-12 lg:gap-x-12 lg:pt-16">
        <div className="relative z-10 min-w-0 md:col-span-7 md:self-end">
          <p className="text-[0.8125rem] font-semibold tracking-[0.12em] text-ouro uppercase lg:text-[0.9375rem]">
            {heroSobretitulo}
          </p>
          <h1 className="mt-3 text-[clamp(2.125rem,8.4vw,4.25rem)] font-bold md:text-[clamp(2.25rem,5vw,4.25rem)] lg:mt-5">
            {titulo}
          </h1>
          <p className="mt-4 max-w-[54ch] leading-normal text-nevoa lg:mt-6 lg:leading-[1.55]">{texto}</p>
          <div data-zona-hero className="mt-6 lg:mt-8">
            <BotaoWhatsapp
              origem={foco}
              foco={foco}
              posicao="hero"
              tamanho="grande"
              className="w-full sm:w-auto sm:min-w-76"
            >
              {botao}
            </BotaoWhatsapp>
            <p className="mt-3 text-sm leading-snug text-nevoa max-sm:text-center sm:text-[0.9375rem]">{heroNota}</p>
          </div>
        </div>

        <div className="min-w-0 self-end md:col-span-5 md:col-start-8 md:row-span-2 md:row-start-1">
          <Imagem
            nome="hero-iphones"
            prioridade
            sizes={SIZES_HERO}
            className="-mx-5 mt-2 w-[calc(100%+2.5rem)] max-w-none max-md:mask-[linear-gradient(to_top,transparent_4%,black_26%)] md:mx-0 md:mt-0 md:-ml-[24%] md:w-[140%] xl:-ml-[26%] xl:w-[155%]"
          />
        </div>

        <ul className="relative z-10 -mt-12 grid grid-cols-2 gap-2.5 sm:gap-3 md:col-span-7 md:col-start-1 md:row-start-2 md:mt-6 md:pb-14 lg:mt-9 lg:grid-cols-4 lg:pb-20">
          {destaques.map((d) => {
            const Desenho = desenhos[d.desenho];
            return (
              <li key={d.titulo} className="vidro rounded-2xl px-2.5 pt-3.5 pb-3 text-center lg:pt-5 lg:pb-4.5">
                <Desenho className="mx-auto h-8 w-auto max-w-full lg:h-11" />
                <p className="mt-2 font-titulo text-[1.0625rem] leading-tight font-bold sm:text-[1.1875rem] lg:text-[1.3125rem]">
                  {d.titulo}
                </p>
                <p className="mt-0.5 text-[0.8125rem] leading-snug text-balance text-nevoa sm:text-sm">{d.texto}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
