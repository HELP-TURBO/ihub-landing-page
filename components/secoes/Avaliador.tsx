"use client";

import { useRef, useState, type ReactNode } from "react";
import {
  avaliador as texto,
  capacidades,
  estados,
  fotoAparelho,
  modelos,
  type Foco,
  type GrupoModelo,
} from "@/lib/conteudo";
import { avaliacaoConcluida, avaliacaoIniciada } from "@/lib/rastreamento";
import { mensagemAvaliacao } from "@/lib/whatsapp";
import { BotaoWhatsapp, LinkWhatsapp } from "../BotaoWhatsapp";
import { IconeCheck, IconeSetaBaixo } from "../icones";
import { PADDING_SECAO, TITULO_SECAO } from "./estilos";

const POSICAO = "avaliador";
const OUTRO_MODELO = "Outro modelo";
const OPCAO =
  "opcao flex min-h-12 cursor-pointer items-center justify-center rounded-xl px-2 text-center text-[0.9375rem] leading-[1.15] font-semibold";
const GRADES: Record<number, string> = {
  2: "grid-cols-2",
  3: "grid-cols-2 sm:grid-cols-3",
  4: "grid-cols-2 sm:grid-cols-4",
  5: "grid-cols-2 sm:grid-cols-5",
};

type OpcoesProps = {
  rotulo: string;
  itens: readonly string[];
  escolhido: string;
  aoEscolher: (valor: string) => void;
  rotular?: (valor: string) => string;
  grade: string;
  className?: string;
};

function Opcoes({ rotulo, itens, escolhido, aoEscolher, rotular = (v) => v, grade, className = "" }: OpcoesProps) {
  return (
    <div role="group" aria-label={rotulo} className={`grid gap-2 ${grade}`}>
      {itens.map((item) => (
        <button
          key={item}
          type="button"
          data-valor={item}
          aria-pressed={escolhido === item}
          onClick={() => aoEscolher(item)}
          className={`${OPCAO} ${className}`}
        >
          {rotular(item)}
        </button>
      ))}
    </div>
  );
}

type PassoProps = {
  n: number;
  titulo: string;
  resposta: string;
  aberto: boolean;
  aoAbrir: () => void;
  children: ReactNode;
};

function Passo({ n, titulo, resposta, aberto, aoAbrir, children }: PassoProps) {
  const circulo = resposta
    ? "bg-ouro text-marinho"
    : aberto
      ? "text-ouro ring-2 ring-ouro"
      : "text-nevoa ring-1 ring-white/35";
  return (
    <li className="border-t border-white/15 first:border-t-0">
      <h3>
        <button
          type="button"
          id={`passo-${n}`}
          aria-expanded={aberto}
          aria-controls={`respostas-${n}`}
          onClick={aoAbrir}
          className="flex min-h-18 w-full cursor-pointer items-center gap-4 py-3 text-left"
        >
          <span
            className={`grid size-9 shrink-0 place-items-center rounded-full text-base font-bold tabular-nums transition-colors ${circulo}`}
          >
            {resposta ? <IconeCheck className="size-5" /> : n}
          </span>
          <span className="flex-1 sm:flex sm:items-baseline sm:justify-between sm:gap-4">
            <span
              className={`block text-[1.1875rem] leading-tight font-bold sm:text-[1.3125rem] ${aberto || resposta ? "" : "text-nevoa"}`}
            >
              {titulo}
            </span>
            {resposta && !aberto && (
              <span className="mt-1 block font-texto text-[0.9375rem] leading-snug font-medium tracking-normal text-ouro sm:mt-0">
                {resposta}
              </span>
            )}
          </span>
          <IconeSetaBaixo
            className={`size-5 shrink-0 text-nevoa transition-transform ${aberto ? "rotate-180" : ""}`}
          />
        </button>
      </h3>
      <div id={`respostas-${n}`} hidden={!aberto} className="passo-abre pb-6">
        {children}
      </div>
    </li>
  );
}

export function Avaliador({ foco }: { foco: Foco }) {
  const [grupo, setGrupo] = useState<GrupoModelo | null>(null);
  const [respostas, setRespostas] = useState({ modelo: "", capacidade: "", estado: "" });
  const [passoAberto, setPassoAberto] = useState(1);
  const lista = useRef<HTMLOListElement>(null);

  function responder(parcial: Partial<typeof respostas>, proximo?: number) {
    const novas = { ...respostas, ...parcial };
    setRespostas(novas);
    avaliacaoIniciada({ foco, posicao: POSICAO });
    if (novas.modelo && novas.capacidade && novas.estado) avaliacaoConcluida({ foco, posicao: POSICAO });
    if (proximo !== undefined) {
      setPassoAberto(proximo);
      requestAnimationFrame(() =>
        lista.current?.querySelector<HTMLElement>(`#passo-${proximo}`)?.focus({ preventScroll: true }),
      );
    }
  }

  function escolherNumero(numero: string) {
    const escolhido = modelos.find((m) => m.numero === numero);
    if (!escolhido) return;
    setGrupo(escolhido);
    if (escolhido.modelos.length === 1) return responder({ modelo: escolhido.modelos[0] }, 2);
    // Pré-carrega as fotos das versões para a troca de imagem ser instantânea.
    for (const m of escolhido.modelos) new Image().src = fotoAparelho(m);
    responder({ modelo: "" });
  }

  const { modelo, capacidade, estado } = respostas;
  const modeloFoto = modelo || grupo?.modelos[0] || "";
  const nomeExibido = modelo || (grupo ? `iPhone ${grupo.numero}` : "");
  const tituloPalco = nomeExibido
    ? nomeExibido === OUTRO_MODELO
      ? texto.palco.outro
      : nomeExibido
    : texto.palco.vazio;
  const detalhes = [capacidade === "Não sei" ? "" : capacidade, estado.toLowerCase()].filter(Boolean).join(", ");
  const alternar = (n: number) => setPassoAberto(passoAberto === n ? 0 : n);

  return (
    <section id="avaliador" className={`sobre-noite bg-noite text-white ${PADDING_SECAO}`}>
      <div className="conteudo">
        <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-12">
          <h2 className={`${TITULO_SECAO} lg:col-span-7`}>{texto.titulo}</h2>
          <p className="max-w-[44ch] text-nevoa lg:col-span-5">{texto.texto}</p>
        </div>

        <div className="mt-7 grid overflow-hidden rounded-foto bg-marinho ring-1 ring-white/10 sm:mt-9 lg:mt-14 lg:grid-cols-12">
          <div className="palco relative flex items-center justify-center gap-6 px-5 py-4 lg:col-span-5 lg:flex-col lg:gap-0 lg:px-8 lg:py-10">
            <img
              key={modeloFoto}
              src={fotoAparelho(modeloFoto === OUTRO_MODELO ? "" : modeloFoto)}
              alt=""
              width={560}
              height={1040}
              decoding="async"
              loading="lazy"
              className="aparelho h-40 w-auto drop-shadow-[0_24px_28px_rgb(0_0_0/0.5)] sm:h-72 lg:h-[26rem]"
            />
            <div aria-live="polite" className="min-h-14 max-lg:w-44 lg:mt-6 lg:text-center">
              <p className="font-titulo text-[1.5rem] leading-tight font-bold tracking-tight lg:text-[1.875rem]">
                {tituloPalco}
              </p>
              <p className="mt-1 text-[0.9375rem] leading-snug text-nevoa">
                {nomeExibido ? detalhes : texto.palco.dica}
              </p>
            </div>
          </div>

          <div className="flex flex-col px-5 pt-2 pb-6 sm:px-8 sm:pb-8 lg:col-span-7 lg:min-h-[41rem] lg:px-10 lg:pt-5 lg:pb-9">
            <ol ref={lista} className="flex-1">
              <Passo
                n={1}
                titulo={texto.modelo.rotulo}
                resposta={modelo}
                aberto={passoAberto === 1}
                aoAbrir={() => alternar(1)}
              >
                <Opcoes
                  rotulo={texto.modelo.rotulo}
                  itens={modelos.map((m) => m.numero)}
                  escolhido={grupo?.numero ?? ""}
                  aoEscolher={escolherNumero}
                  grade="grid-cols-4 sm:grid-cols-6"
                  className="min-h-14 font-titulo text-[1.1875rem]! sm:min-h-16 sm:text-[1.3125rem]!"
                />
                {grupo && grupo.modelos.length > 1 && (
                  <div key={grupo.numero} className="passo-abre mt-5">
                    <p className="mb-2.5 text-[0.9375rem] font-medium text-nevoa">{texto.modelo.versao}</p>
                    <Opcoes
                      rotulo={texto.modelo.versao}
                      itens={grupo.modelos}
                      escolhido={modelo}
                      aoEscolher={(v) => responder({ modelo: v }, 2)}
                      rotular={(v) => v.replace("iPhone ", "")}
                      grade={GRADES[grupo.modelos.length]}
                    />
                  </div>
                )}
              </Passo>
              <Passo
                n={2}
                titulo={texto.capacidade.rotulo}
                resposta={capacidade}
                aberto={passoAberto === 2}
                aoAbrir={() => alternar(2)}
              >
                <Opcoes
                  rotulo={texto.capacidade.rotulo}
                  itens={capacidades}
                  escolhido={capacidade}
                  aoEscolher={(v) => responder({ capacidade: v }, 3)}
                  grade="grid-cols-3"
                />
              </Passo>
              <Passo
                n={3}
                titulo={texto.estado.rotulo}
                resposta={estado}
                aberto={passoAberto === 3}
                aoAbrir={() => alternar(3)}
              >
                <Opcoes
                  rotulo={texto.estado.rotulo}
                  itens={estados}
                  escolhido={estado}
                  aoEscolher={(v) => responder({ estado: v })}
                  grade="grid-cols-1 sm:grid-cols-3"
                />
              </Passo>
            </ol>

            <BotaoWhatsapp
              origem="troca"
              foco={foco}
              posicao={POSICAO}
              icone="seta"
              mensagem={mensagemAvaliacao(nomeExibido, capacidade, estado)}
              modelo={nomeExibido || undefined}
              className="mt-4 w-full"
            >
              {texto.botao}
            </BotaoWhatsapp>
            <LinkWhatsapp
              origem="troca"
              foco={foco}
              posicao={`${POSICAO}_direto`}
              className="mt-2 inline-flex min-h-11 items-center self-center text-[0.9375rem] font-medium text-white underline decoration-ouro/70 underline-offset-4 hover:decoration-ouro"
            >
              {texto.direto}
            </LinkWhatsapp>
            <p className="mt-2 text-sm leading-snug text-nevoa sm:text-center">{texto.nota}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
