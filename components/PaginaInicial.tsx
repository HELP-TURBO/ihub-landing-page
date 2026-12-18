import type { Foco } from "@/lib/conteudo";
import { dadosPaginaInicial, serializarJsonLd } from "@/lib/dadosEstruturados";
import { BarraMobile } from "./BarraMobile";
import { Cabecalho } from "./Cabecalho";
import { Campanha } from "./Campanha";
import { ProvedorConsentimento } from "./Consentimento";
import { Medicao } from "./Medicao";
import { Rodape } from "./Rodape";
import { Avaliador } from "./secoes/Avaliador";
import { Confianca } from "./secoes/Confianca";
import { CtaFinal } from "./secoes/CtaFinal";
import { Depoimentos } from "./secoes/Depoimentos";
import { Duvidas } from "./secoes/Duvidas";
import { Hero } from "./secoes/Hero";
import { Opcoes } from "./secoes/Opcoes";
import { Presenca } from "./secoes/Presenca";
import { Troca } from "./secoes/Troca";

// Calculado no build: a página é estática.
const jsonLd = serializarJsonLd(dadosPaginaInicial());

export function PaginaInicial({ foco }: { foco: Foco }) {
  return (
    <ProvedorConsentimento>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <div id="top">
        <Campanha />
        <Cabecalho foco={foco} />
        <main>
          <Hero foco={foco} />
          <Troca foco={foco} />
          <Opcoes foco={foco} />
          <Avaliador foco={foco} />
          <Confianca />
          <Depoimentos foco={foco} />
          <Presenca />
          <Duvidas />
          <CtaFinal foco={foco} />
        </main>
        <Rodape foco={foco} />
      </div>
      <BarraMobile foco={foco} />
      <Medicao foco={foco} />
    </ProvedorConsentimento>
  );
}
