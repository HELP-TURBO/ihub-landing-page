import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

/**
 * Robôs de busca e de IA liberados explicitamente. Ficar visível nas respostas
 * do ChatGPT, Claude, Perplexity, Copilot, Gemini e Apple Intelligence depende
 * de esses robôs poderem ler o site.
 */
const ROBOS_IA = [
  // OpenAI (ChatGPT Search, navegação e treino)
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",
  // Anthropic (Claude)
  "Claude-SearchBot",
  "Claude-User",
  "ClaudeBot",
  // Perplexity
  "PerplexityBot",
  "Perplexity-User",
  // Google (Gemini / AI Overviews) e Apple (Siri, Apple Intelligence)
  "Google-Extended",
  "Applebot",
  "Applebot-Extended",
  // Outros assistentes e buscadores
  "Bingbot",
  "DuckAssistBot",
  "Amazonbot",
  "meta-externalagent",
  "MistralAI-User",
  "YouBot",
];

export default function robots(): MetadataRoute.Robots {
  // Antes de publicar (NEXT_PUBLIC_PERMITIR_INDEXACAO diferente de "true"):
  // bloqueia tudo, inclusive robôs de IA que não leem a meta "noindex".
  if (!site.permitirIndexacao) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }

  // /foco/* são as variações de anúncio (mesmo conteúdo da página inicial).
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: "/foco/" },
      { userAgent: ROBOS_IA, allow: "/", disallow: "/foco/" },
    ],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
