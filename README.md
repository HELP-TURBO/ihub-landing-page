# iHub Brasil — Landing page (Next.js)

Landing page da iHub Brasil convertida do HTML/React (Vite) original para
**Next.js 16 (App Router) + Tailwind CSS 4 + Lenis** (rolagem suave).

Imagens, SVGs e fontes são os arquivos originais, sem alteração (conferido por
checksum). As fotos são servidas com `<img srcset>` e não passam pelo
`next/image` justamente para não serem reprocessadas.

## Como rodar

```bash
npm install
cp .env.example .env.local   # e preencha os valores
npm run dev                  # http://localhost:3000
npm run build && npm start   # produção
```

Requer Node.js 20.9 ou mais recente.

## Variáveis de ambiente

Nenhuma é secreta: as `NEXT_PUBLIC_` ficam visíveis no navegador e a `INDEXNOW_KEY`
fica pública em `/indexnow-key.txt` por definição do protocolo. Nunca coloque segredos nelas. São validadas em `lib/site.ts`.

| Variável | Para que serve | Padrão |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Domínio final (canônico, Open Graph, sitemap) | `https://www.ihubiphones.com.br` em produção; `http://localhost:3000` em desenvolvimento |
| `NEXT_PUBLIC_WHATSAPP_NUMERO` | WhatsApp da loja, só dígitos com 55 + DDD | `5542988706948` |
| `NEXT_PUBLIC_GTM_ID` | Google Tag Manager (`GTM-XXXXXXX`). `off` = sem medição e sem aviso de cookies | `GTM-MGWJM78J` em produção; desativado em desenvolvimento |
| `NEXT_PUBLIC_PERMITIR_INDEXACAO` | `true` libera Google, Bing e robôs de IA; qualquer outro valor bloqueia no `robots.txt` e mantém `noindex` | `false` |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Código da meta de verificação do Google Search Console | vazio |
| `NEXT_PUBLIC_BING_SITE_VERIFICATION` | Código da meta `msvalidate.01` do Bing Webmaster Tools | vazio |
| `INDEXNOW_KEY` | Chave do IndexNow, servida em `/indexnow-key.txt` (`npm run indexnow`) | vazio |

Na Vercel, cadastre-as em *Settings → Environment Variables* e faça um novo deploy
(valores `NEXT_PUBLIC_` entram no build).

## Branches

- `main`: produção. Pode receber push direto.
- Toda alteração nova vai numa branch `ihub-<nome-da-alteracao>`, criada a partir da `main`:

  ```powershell
  npm run branch -- ajuste no rodape
  ```

  Isso cria `ihub-ajuste-no-rodape`. O hook `.githooks/pre-push`, ativado no `npm install`, recusa o push de branches fora desse padrão.

## SEO e GEO

Dados estruturados, `llms.txt`, robôs de IA, sitemap e o passo a passo para indexar no Google e no Bing estão em [SEO.md](SEO.md).

## Páginas

- `/` — landing
- `/?foco=troca`, `/?foco=seminovo`, `/?foco=novo` — variações para anúncios
  (o `proxy.ts` serve `/foco/<foco>` sem mudar a URL; já saem prontas do servidor)
- `/politica-de-privacidade` e `/termos-de-uso` — também abrem em janela na landing
- `/privacidade.html` → redireciona para a política (endereço antigo)

## Medição (Google Tag Manager e Google Ads)

- Contêiner `GTM-MGWJM78J`, conta do Google Ads `AW-18643136261`. A tag do Google Ads
  é carregada pelo GTM; não cole o `gtag.js` na página, para não contar em dobro.
- Todo botão ou link de WhatsApp da landing usa `LinkWhatsapp`/`BotaoWhatsapp`, que envia o evento
  `clique_whatsapp` ao `dataLayer` (com `origem`, `posicao`, `foco`, `cta` e UTMs).
- No GTM, o acionador de evento personalizado `clique_whatsapp` dispara a conversão
  "Clique WhatsApp iHub" do Google Ads. Se renomear o evento no código, renomeie no GTM.

- Cookies: aceitar libera os cookies de anúncio. Recusar os nega, apaga os já gravados e
  tira `gclid`/`fbclid` do `dataLayer`. A visita e o clique seguem para o Google sem cookies
  (Consent Mode v2 avançado), e o Google Ads pode estimar parte dessas conversões.

## Onde editar

- Textos: `lib/conteudo.ts`
- Dados da loja (CNPJ, endereço, garantia, campanha): `lib/site.ts`
- Cores e estilos globais: `app/globals.css`
- Seções: `components/secoes/`
- Textos legais: `components/legal/`

## Segurança (resumo)

- Cabeçalhos: CSP, `X-Frame-Options: DENY`, HSTS, `nosniff`, `Referrer-Policy`,
  `Permissions-Policy`, COOP; `X-Powered-By` removido (`next.config.ts`).
- Parâmetros de campanha (UTM, gclid, fbclid) passam por lista de chaves
  permitidas e são higienizados antes de ir para o `dataLayer`.
- `?foco=` só aceita `troca`, `seminovo` ou `novo`.
- GTM só carrega com ID válido e com Consent Mode v2 negado até o aceite.
- Links externos com `rel="noopener noreferrer"`; JSON-LD escapado.
- A política deixou de ser carregada em `<iframe>`.

Se o GTM disparar pixels de outros domínios além de Google e Meta, adicione-os
na CSP em `next.config.ts`.
