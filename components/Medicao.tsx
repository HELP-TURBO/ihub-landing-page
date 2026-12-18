"use client";

import { useEffect } from "react";
import type { Foco } from "@/lib/conteudo";
import { iniciarGtm, paginaVista, salvarOrigem } from "@/lib/rastreamento";

/** Guarda a origem da visita, carrega o GTM (se configurado) e registra a visualização. */
export function Medicao({ foco }: { foco: Foco }) {
  useEffect(() => {
    salvarOrigem();
    iniciarGtm();
    paginaVista({ foco });
  }, [foco]);

  return null;
}
