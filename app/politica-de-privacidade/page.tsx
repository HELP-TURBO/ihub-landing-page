import type { Metadata } from "next";
import { PaginaLegal } from "@/components/legal/PaginaLegal";
import { PoliticaPrivacidade } from "@/components/legal/PoliticaPrivacidade";
import { dadosPaginaLegal, serializarJsonLd } from "@/lib/dadosEstruturados";
import { openGraphBase } from "@/lib/seo";

const titulo = "Política de privacidade";
const descricao = "Como a iHub Brasil trata os seus dados no site, no WhatsApp e na medição de anúncios.";

export const metadata: Metadata = {
  title: titulo,
  description: descricao,
  alternates: { canonical: "/politica-de-privacidade" },
  openGraph: { ...openGraphBase, title: `${titulo} | iHub Brasil`, description: descricao, url: "/politica-de-privacidade" },
};

const jsonLd = serializarJsonLd(dadosPaginaLegal("/politica-de-privacidade", titulo, descricao));

export default function Pagina() {
  return (
    <PaginaLegal>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <PoliticaPrivacidade />
    </PaginaLegal>
  );
}
