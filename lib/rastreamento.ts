/**
 * Medição (dataLayer / Google Tag Manager) e consentimento de cookies.
 * Só roda no navegador. Tudo que vem da URL é filtrado por lista de chaves
 * permitidas e higienizado antes de ir para o dataLayer, para que parâmetros
 * maliciosos (ex.: ?utm_source=<script>) não cheguem a tags do GTM.
 */
import { gtmAtivo, site } from "./site";

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

const CHAVES_ORIGEM = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "fbclid",
  "gclid",
] as const;

const TAMANHO_MAXIMO = 150;

function higienizar(valor: unknown): string {
  if (typeof valor !== "string") return "";
  return valor
    .normalize("NFC")
    .replace(/[\u0000-\u001f\u007f<>"'`\\{}]/g, "")
    .trim()
    .slice(0, TAMANHO_MAXIMO);
}

function filtrarOrigem(fonte: Record<string, unknown>): Record<string, string> {
  const resultado: Record<string, string> = {};
  for (const chave of CHAVES_ORIGEM) {
    const valor = higienizar(fonte[chave]);
    if (valor) resultado[chave] = valor;
  }
  return resultado;
}

/** Guarda na sessão os parâmetros de campanha da URL de entrada. */
export function salvarOrigem(): void {
  const parametros = new URLSearchParams(window.location.search);
  const origem = filtrarOrigem(Object.fromEntries(parametros));
  if (!Object.keys(origem).length) return;
  try {
    sessionStorage.setItem("origem", JSON.stringify(origem));
  } catch {}
}

function lerOrigem(): Record<string, string> {
  try {
    const bruto: unknown = JSON.parse(sessionStorage.getItem("origem") ?? "{}");
    return bruto && typeof bruto === "object" && !Array.isArray(bruto)
      ? filtrarOrigem(bruto as Record<string, unknown>)
      : {};
  } catch {
    return {};
  }
}

function novoId(): string {
  return crypto.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

type Dados = Record<string, string | undefined>;

export function evento(nome: string, dados: Dados = {}): void {
  window.dataLayer = window.dataLayer ?? [];
  // event e event_id por último: nada vindo de fora consegue sobrescrevê-los.
  window.dataLayer.push({ ...dados, ...lerOrigem(), event: nome, event_id: novoId() });
}

const enviados = new Set<string>();
function eventoUnico(nome: string, dados: Dados): void {
  if (enviados.has(nome)) return;
  enviados.add(nome);
  evento(nome, dados);
}

export const paginaVista = (dados: Dados) => eventoUnico("page_view", dados);
export const avaliacaoIniciada = (dados: Dados) => eventoUnico("avaliacao_iniciada", dados);
export const avaliacaoConcluida = (dados: Dados) => eventoUnico("avaliacao_concluida", dados);

export function cliqueWhatsapp(dados: { origem: string; posicao: string; foco: string; modelo?: string }) {
  evento("clique_whatsapp", { ...dados, cta: `${dados.posicao}_${dados.origem}` });
}

/* ---------- Consentimento ---------- */

export type Escolha = "aceito" | "recusado";
const CHAVE_COOKIES = "cookies";
const EVENTO_MUDOU = "ihub:consentimento";

export function lerConsentimento(): Escolha | null {
  try {
    const valor = localStorage.getItem(CHAVE_COOKIES);
    return valor === "aceito" || valor === "recusado" ? valor : null;
  } catch {
    return null;
  }
}

// gtag precisa receber o objeto `arguments` (é o formato que o GTM reconhece).
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function gtag(..._args: unknown[]): void {
  window.dataLayer = window.dataLayer ?? [];
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments);
}

function estadoConsentimento(escolha: Escolha | null) {
  const valor = escolha === "aceito" ? "granted" : "denied";
  return {
    ad_storage: valor,
    ad_user_data: valor,
    ad_personalization: valor,
    analytics_storage: valor,
  };
}

export function salvarConsentimento(escolha: Escolha): void {
  try {
    localStorage.setItem(CHAVE_COOKIES, escolha);
  } catch {}
  gtag("consent", "update", estadoConsentimento(escolha));
  evento("consentimento_atualizado", { consentimento: escolha });
  window.dispatchEvent(new Event(EVENTO_MUDOU));
}

export function observarConsentimento(aoMudar: () => void): () => void {
  const aoArmazenar = (e: StorageEvent) => e.key === CHAVE_COOKIES && aoMudar();
  window.addEventListener(EVENTO_MUDOU, aoMudar);
  window.addEventListener("storage", aoArmazenar);
  return () => {
    window.removeEventListener(EVENTO_MUDOU, aoMudar);
    window.removeEventListener("storage", aoArmazenar);
  };
}

let gtmIniciado = false;

/** Define o consentimento padrão (negado até o aceite) e só então carrega o GTM. */
export function iniciarGtm(): void {
  if (!gtmAtivo || gtmIniciado) return;
  gtmIniciado = true;
  gtag("consent", "default", { ...estadoConsentimento(lerConsentimento()), wait_for_update: 500 });
  window.dataLayer!.push({ "gtm.start": Date.now(), event: "gtm.js" });
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(site.gtmId)}`;
  document.head.append(script);
}
