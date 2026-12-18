import { site } from "@/lib/site";

/**
 * Arquivo de verificação do IndexNow (Bing, Yandex, Seznam, Naver...).
 * Só existe quando INDEXNOW_KEY está definida. Ver scripts/indexnow.mjs.
 */
export const dynamic = "force-static";

export function GET() {
  if (!site.indexNowKey) return new Response("Não encontrado", { status: 404 });
  return new Response(site.indexNowKey, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
