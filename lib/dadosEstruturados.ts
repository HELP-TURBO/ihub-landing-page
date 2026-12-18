import { depoimentos, duvidas, hero } from "./conteudo";
import { site } from "./site";

/**
 * Dados estruturados (schema.org em JSON-LD) da página inicial.
 * Descrevem a loja como entidade (nome, endereço, contato, serviços, avaliações)
 * para o Google, o Bing e os buscadores com IA (ChatGPT, Perplexity, Copilot,
 * Gemini) entenderem e citarem a iHub com os dados certos.
 */

const e = site.endereco;
const LOJA = `${site.url}/#loja`;
const SITE = `${site.url}/#site`;
const PAGINA = `${site.url}/#pagina`;
const telefone = `+${site.whatsapp.slice(0, 2)}-${site.whatsapp.slice(2, 4)}-${site.whatsapp.slice(4)}`;
const nota = Number(site.google.nota.replace(",", "."));

const servicos = [
  {
    nome: "iPhone novo lacrado",
    descricao: `iPhones novos, na caixa e lacrados, com parcelamento em até ${site.parcelasMax}x no cartão.`,
  },
  {
    nome: "iPhone seminovo com garantia",
    descricao: `iPhones seminovos testados, com a saúde da bateria informada e ${site.garantiaSeminovo} de garantia.`,
  },
  {
    nome: "Troca de iPhone usado",
    descricao: `Avaliação do seu iPhone atual para usar como entrada na compra de outro, com a diferença em até ${site.parcelasMax}x.`,
  },
  {
    nome: "Avaliação de iPhone usado",
    descricao: "Estimativa pelo WhatsApp a partir do modelo, da capacidade e do estado; valor definitivo após o teste do aparelho.",
  },
];

export function dadosPaginaInicial() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["MobilePhoneStore", "Organization"],
        "@id": LOJA,
        name: site.nome,
        alternateName: ["iHub", "Ihub Brasil"],
        legalName: site.razaoSocial,
        ...(site.cnpj ? { taxID: site.cnpj } : {}),
        description: site.descricao,
        slogan: site.slogan,
        url: `${site.url}/`,
        logo: { "@type": "ImageObject", url: `${site.url}/brand/logo-ihub-navy.svg` },
        image: [`${site.url}/img/fachada-502.webp`, `${site.url}/og-image.jpg`],
        telephone: telefone,
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer service",
          telephone: telefone,
          url: `https://wa.me/${site.whatsapp}`,
          availableLanguage: "pt-BR",
          areaServed: "BR",
        },
        address: {
          "@type": "PostalAddress",
          streetAddress: e.rua,
          addressLocality: e.cidade,
          addressRegion: e.uf,
          postalCode: e.cep,
          addressCountry: "BR",
        },
        geo: { "@type": "GeoCoordinates", latitude: e.lat, longitude: e.lng },
        hasMap: `https://www.google.com/maps?q=${e.lat},${e.lng}`,
        areaServed: [
          { "@type": "City", name: `${e.cidade}, ${e.uf}` },
          { "@type": "Country", name: "Brasil" },
        ],
        currenciesAccepted: "BRL",
        paymentAccepted: "Cartão de crédito",
        knowsAbout: ["iPhone", "iPhone seminovo", "Troca de iPhone", "Avaliação de iPhone usado", "Apple"],
        sameAs: [site.instagram],
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: nota,
          bestRating: 5,
          worstRating: 1,
          reviewCount: site.google.avaliacoes,
        },
        review: depoimentos.itens.map((d) => ({
          "@type": "Review",
          author: { "@type": "Person", name: d.nome },
          reviewRating: { "@type": "Rating", ratingValue: 5, bestRating: 5 },
          reviewBody: d.texto,
          publisher: { "@type": "Organization", name: "Google" },
        })),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "iPhones e serviços",
          itemListElement: servicos.map((s) => ({
            "@type": "Offer",
            priceCurrency: "BRL",
            areaServed: { "@type": "Country", name: "Brasil" },
            itemOffered: { "@type": "Service", name: s.nome, description: s.descricao, provider: { "@id": LOJA } },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": SITE,
        url: `${site.url}/`,
        name: site.nome,
        description: site.descricao,
        inLanguage: "pt-BR",
        publisher: { "@id": LOJA },
      },
      {
        "@type": "WebPage",
        "@id": PAGINA,
        url: `${site.url}/`,
        name: `${site.nome} | iPhone novo, seminovo e troca em ${e.cidade}/${e.uf}`,
        headline: hero.geral.titulo,
        description: site.descricao,
        inLanguage: "pt-BR",
        isPartOf: { "@id": SITE },
        about: { "@id": LOJA },
        primaryImageOfPage: { "@type": "ImageObject", url: `${site.url}/og-image.jpg`, width: 1200, height: 630 },
        dateModified: site.atualizadoEm,
        mainEntity: { "@id": `${site.url}/#duvidas` },
      },
      {
        "@type": "FAQPage",
        "@id": `${site.url}/#duvidas`,
        inLanguage: "pt-BR",
        isPartOf: { "@id": PAGINA },
        mainEntity: duvidas.itens.map((d) => ({
          "@type": "Question",
          name: d.pergunta,
          acceptedAnswer: { "@type": "Answer", text: d.resposta },
        })),
      },
    ],
  };
}

/** Dados de uma página legal: página + trilha (Início › Página). */
export function dadosPaginaLegal(caminho: string, titulo: string, descricao: string) {
  const url = `${site.url}${caminho}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#pagina`,
        url,
        name: titulo,
        description: descricao,
        inLanguage: "pt-BR",
        isPartOf: { "@id": SITE },
        publisher: { "@id": LOJA },
        dateModified: site.atualizadoEm,
        breadcrumb: { "@id": `${url}#trilha` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#trilha`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Início", item: `${site.url}/` },
          { "@type": "ListItem", position: 2, name: titulo, item: url },
        ],
      },
    ],
  };
}

/** Serializa para <script type="application/ld+json">, escapando "<" para nada fechar a tag. */
export function serializarJsonLd(dados: unknown): string {
  return JSON.stringify(dados).replace(/</g, "\\u003c");
}
