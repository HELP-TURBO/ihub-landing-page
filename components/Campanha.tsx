"use client";

import { useSyncExternalStore } from "react";
import { site } from "@/lib/site";

const hojeEmSaoPaulo = () =>
  new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Sao_Paulo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());

const semAssinatura = () => () => {};

/** Faixa de campanha no topo, exibida só entre as datas configuradas em lib/site.ts. */
export function Campanha() {
  const { campanha } = site;
  const ativa = useSyncExternalStore(
    semAssinatura,
    () => {
      if (!campanha) return false;
      const hoje = hojeEmSaoPaulo();
      return hoje >= campanha.inicio && hoje <= campanha.fim;
    },
    () => false,
  );

  if (!campanha || !ativa) return null;
  return (
    <p className="bg-ouro px-5 py-2 text-center text-[0.9375rem] leading-snug font-medium">{campanha.texto}</p>
  );
}
