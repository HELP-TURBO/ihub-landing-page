"use client";

import type { ReactNode } from "react";
import { mensagens, type Foco } from "@/lib/conteudo";
import { cliqueWhatsapp } from "@/lib/rastreamento";
import { linkWhatsapp } from "@/lib/whatsapp";
import { IconeSeta, IconeWhatsapp } from "./icones";

type LinkProps = {
  /** Qual mensagem padrão usar (geral, troca, seminovo, novo). */
  origem: Foco;
  /** Onde o botão está na página (para a medição). */
  posicao: string;
  /** Foco da página atual (?foco=). */
  foco: Foco;
  mensagem?: string;
  modelo?: string;
  className?: string;
  children: ReactNode;
};

/** Link para o WhatsApp que registra o clique no dataLayer. */
export function LinkWhatsapp({ origem, posicao, foco, mensagem, modelo, className, children }: LinkProps) {
  return (
    <a
      href={linkWhatsapp(origem, mensagem ?? mensagens[origem])}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => cliqueWhatsapp({ origem, posicao, foco, modelo })}
      className={className}
    >
      {children}
    </a>
  );
}

const BASE = "group/botao inline-flex items-center rounded-botao transition-colors";
const TAMANHOS = {
  normal:
    "min-h-15 justify-between gap-4 py-2 pr-2 pl-6 text-left text-base leading-tight font-semibold text-balance sm:text-[1.0625rem]",
  grande:
    "min-h-17 justify-between gap-3 py-2 pr-2.5 pl-6 text-left text-[1.125rem] leading-tight font-bold text-balance shadow-[0_14px_44px_-12px_rgb(235_201_137/0.55)] sm:pl-7 lg:min-h-18 lg:pl-8 lg:text-[1.3125rem]",
  compacto:
    "min-h-11 justify-center gap-1.5 px-3 text-[0.8125rem] font-semibold whitespace-nowrap min-[22.5rem]:text-sm min-[23.5rem]:gap-2 min-[23.5rem]:px-4 min-[23.5rem]:text-[0.9375rem]",
};
const CORES = {
  ouro: "bg-ouro text-marinho hover:bg-ouro-claro",
  marinho: "bg-marinho text-white hover:bg-marinho-2",
};
const CORES_ICONE = { ouro: "bg-marinho text-ouro", marinho: "bg-ouro text-marinho" };

type BotaoProps = Omit<LinkProps, "className"> & {
  tamanho?: keyof typeof TAMANHOS;
  cor?: keyof typeof CORES;
  icone?: "whatsapp" | "seta";
  className?: string;
};

export function BotaoWhatsapp({
  tamanho = "normal",
  cor = "ouro",
  icone = "whatsapp",
  className = "",
  children,
  ...resto
}: BotaoProps) {
  const Icone = icone === "seta" ? IconeSeta : IconeWhatsapp;
  return (
    <LinkWhatsapp {...resto} className={`${BASE} ${TAMANHOS[tamanho]} ${CORES[cor]} ${className}`}>
      {tamanho === "compacto" && <Icone className="size-[1.125rem] shrink-0" />}
      {children}
      {tamanho !== "compacto" && (
        <span
          className={`grid shrink-0 place-items-center rounded-full transition-transform group-hover/botao:scale-105 ${
            tamanho === "grande" ? "size-12 lg:size-13" : "size-11"
          } ${CORES_ICONE[cor]}`}
        >
          <Icone className={tamanho === "grande" ? "size-6.5" : "size-[1.375rem]"} />
        </span>
      )}
    </LinkWhatsapp>
  );
}
