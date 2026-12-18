import type { Metadata } from "next";
import { PaginaLegal } from "@/components/legal/PaginaLegal";
import { TermosUso } from "@/components/legal/TermosUso";
import { dadosPaginaLegal, serializarJsonLd } from "@/lib/dadosEstruturados";
import { openGraphBase } from "@/lib/seo";

const titulo = "Termos de uso";
const descricao = "Regras de uso do site da iHub Brasil, avaliação de aparelhos, garantia e compras.";

export const metadata: Metadata = {
  title: titulo,
  description: descricao,
  alternates: { canonical: "/termos-de-uso" },
  openGraph: { ...openGraphBase, title: `${titulo} | iHub Brasil`, description: descricao, url: "/termos-de-uso" },
};

const jsonLd = serializarJsonLd(dadosPaginaLegal("/termos-de-uso", titulo, descricao));

export default function Pagina() {
  return (
    <PaginaLegal>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <TermosUso />
    </PaginaLegal>
  );
}
