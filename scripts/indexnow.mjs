/**
 * Avisa o Bing (e Yandex, Seznam, Naver, Yep) pelo IndexNow que as páginas
 * do site foram publicadas ou mudaram. O Copilot e o ChatGPT Search usam o
 * índice do Bing, então isso acelera a entrada do site nas respostas de IA.
 *
 * Uso, depois do deploy (com NEXT_PUBLIC_SITE_URL e INDEXNOW_KEY iguais aos da produção):
 *   npm run indexnow
 *
 * O Google não usa IndexNow: para ele, envie o sitemap no Search Console.
 */

const site = (process.env.NEXT_PUBLIC_SITE_URL ?? "").replace(/\/+$/, "");
const chave = (process.env.INDEXNOW_KEY ?? "").trim();

function falhar(mensagem) {
  console.error(`IndexNow: ${mensagem}`);
  process.exit(1);
}

let url;
try {
  url = new URL(site);
} catch {
  falhar("defina NEXT_PUBLIC_SITE_URL com o endereço publicado (ex.: https://www.seudominio.com.br).");
}
if (url.protocol !== "https:" || ["localhost", "127.0.0.1"].includes(url.hostname)) {
  falhar(`"${site}" não é um endereço público com https.`);
}
if (!/^[A-Za-z0-9-]{8,128}$/.test(chave)) {
  falhar("defina INDEXNOW_KEY (8 a 128 letras, números ou hífens).");
}

// 1) A chave precisa estar publicada no site, senão o IndexNow recusa o envio.
const localChave = `${url.origin}/indexnow-key.txt`;
const respostaChave = await fetch(localChave);
const chavePublicada = respostaChave.ok ? (await respostaChave.text()).trim() : "";
if (chavePublicada !== chave) {
  falhar(`${localChave} não devolve a chave. Publique o site com INDEXNOW_KEY definida antes de rodar este script.`);
}

// 2) As URLs vêm do sitemap publicado, que é a lista oficial de páginas.
const respostaSitemap = await fetch(`${url.origin}/sitemap.xml`);
if (!respostaSitemap.ok) falhar(`não consegui ler ${url.origin}/sitemap.xml (HTTP ${respostaSitemap.status}).`);
const urls = [...(await respostaSitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map((m) => m[1].trim())
  .filter((u) => u.startsWith(url.origin));
if (urls.length === 0) falhar("o sitemap não tem URLs deste domínio.");

// 3) Envio.
const resposta = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: url.hostname, key: chave, keyLocation: localChave, urlList: urls }),
});

if (resposta.status === 200 || resposta.status === 202) {
  console.log(`IndexNow: ${urls.length} URL(s) enviada(s) (HTTP ${resposta.status}).`);
  for (const u of urls) console.log(`  - ${u}`);
} else {
  falhar(`envio recusado (HTTP ${resposta.status}): ${await resposta.text()}`);
}
