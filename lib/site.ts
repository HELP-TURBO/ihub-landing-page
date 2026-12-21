/**
 * Dados da loja e configuração lida das variáveis de ambiente.
 * Os valores de ambiente são validados aqui para que nada malformado chegue
 * a URLs, ao <head> ou ao carregamento de scripts de terceiros.
 */

const WHATSAPP_PADRAO = "5542988706948";
const URL_PADRAO = "https://www.ihubiphones.com.br";
const GTM_PADRAO = "GTM-MGWJM78J";
const producao = process.env.NODE_ENV === "production";

function lerWhatsapp(): string {
  const valor = (process.env.NEXT_PUBLIC_WHATSAPP_NUMERO ?? "").replace(/\D/g, "");
  return /^55\d{10,11}$/.test(valor) ? valor : WHATSAPP_PADRAO;
}

function formatarTelefone(numero: string): string {
  const ddd = numero.slice(2, 4);
  const resto = numero.slice(4);
  return resto.length === 9
    ? `(${ddd}) ${resto.slice(0, 5)}-${resto.slice(5)}`
    : `(${ddd}) ${resto.slice(0, 4)}-${resto.slice(4)}`;
}

/** Em produção, sem valor válido (ou com localhost), usa o domínio oficial. */
function lerUrlSite(): string {
  const valor = process.env.NEXT_PUBLIC_SITE_URL;
  try {
    const url = new URL(valor ?? "");
    const local = url.hostname === "localhost" || url.hostname === "127.0.0.1";
    if ((url.protocol === "https:" || url.protocol === "http:") && !(producao && local)) {
      return url.origin;
    }
  } catch {}
  return producao ? URL_PADRAO : "http://localhost:3000";
}

/** Em produção, vazio usa o contêiner oficial; "off" desativa. Em desenvolvimento, vazio desativa. */
function lerGtm(): string {
  const valor = (process.env.NEXT_PUBLIC_GTM_ID ?? "").trim() || (producao ? GTM_PADRAO : "");
  return /^GTM-[A-Z0-9]+$/.test(valor) ? valor : "";
}

/** Lê um código de verificação/chave e só aceita o formato esperado (vai para o <head> ou para uma URL). */
function lerCodigo(valorBruto: string | undefined, formato: RegExp): string {
  const valor = (valorBruto ?? "").trim();
  return formato.test(valor) ? valor : "";
}

const whatsapp = lerWhatsapp();

export type Campanha = { texto: string; inicio: string; fim: string } | null;

export const site = {
  nome: "iHub Brasil",
  razaoSocial: "Ihub Brasil LTDA",
  /** Preencha com o CNPJ (ex.: "00.000.000/0001-00") para exibir no rodapé e nas páginas legais. */
  cnpj: null as string | null,
  whatsapp,
  whatsappExibicao: formatarTelefone(whatsapp),
  instagram: "https://www.instagram.com/iphones.ihub/",
  slogan: "Tecnologia que conecta. Experiência que conquista.",
  descricao:
    "Loja de iPhone em União da Vitória/PR: iPhones novos e lacrados, seminovos testados com 3 meses de garantia e troca do seu iPhone usado como entrada, com a diferença em até 18x no cartão. Envio para todo o Brasil.",
  /** Data da última revisão do conteúdo (sitemap e dados estruturados). Atualize ao mudar textos. */
  atualizadoEm: "2026-12-18",
  endereco: {
    rua: "Av. Interventor Manoel Ribas, 455, Sala 01",
    bairro: "Centro",
    cidade: "União da Vitória",
    uf: "PR",
    cep: "84600-280",
    lat: -26.229096,
    lng: -51.0879513,
  },
  google: { nota: "5,0", avaliacoes: 17, conferidoEm: "2026-12-17" },
  garantiaSeminovo: "3\u00A0meses",
  parcelasMax: 18,
  /** Faixa de campanha no topo. Ex.: { texto: "...", inicio: "2026-12-20", fim: "2026-12-26" } */
  campanha: null as Campanha,
  url: lerUrlSite(),
  gtmId: lerGtm(),
  permitirIndexacao: process.env.NEXT_PUBLIC_PERMITIR_INDEXACAO === "true",
  verificacao: {
    /** Google Search Console: só o valor de content da meta "google-site-verification". */
    google: lerCodigo(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION, /^[A-Za-z0-9_-]{20,100}$/),
    /** Bing Webmaster Tools: só o valor de content da meta "msvalidate.01". */
    bing: lerCodigo(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION, /^[A-Fa-f0-9]{32}$/),
  },
  /** Chave do IndexNow (Bing, Yandex e outros), servida em /indexnow-key.txt. */
  indexNowKey: lerCodigo(process.env.INDEXNOW_KEY, /^[A-Za-z0-9-]{8,128}$/),
} as const;

export const gtmAtivo = site.gtmId !== "";
