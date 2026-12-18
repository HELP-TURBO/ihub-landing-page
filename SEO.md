# SEO e GEO: o que já está no site e como indexar

GEO (Generative Engine Optimization) é aparecer nas respostas de IA: ChatGPT, Gemini, Copilot, Perplexity, Claude e AI Overviews do Google. Essas ferramentas buscam no índice do **Google** e do **Bing**, então estar bem indexado nos dois é o primeiro passo.

## O que já está pronto no código

| Item | Onde | Para quê |
|---|---|---|
| Título, descrição e palavras-chave locais | `app/layout.tsx` | Resultado do Google com "iPhone", "seminovo", "troca", "União da Vitória/PR" |
| Dados estruturados (JSON-LD) | `lib/dadosEstruturados.ts` | Loja (endereço, coordenadas, WhatsApp, Instagram), serviços, nota 5,0 com 17 avaliações, 5 depoimentos, site, página e FAQ. É o que as IAs usam para "entender" a loja |
| FAQ com 6 perguntas | `lib/conteudo.ts` → `duvidas` | Respostas diretas e citáveis. As 4 novas usam só informações que já estavam no site |
| `/llms.txt` | `app/llms.txt/route.ts` | Resumo da loja em Markdown para assistentes de IA, gerado dos mesmos dados da página |
| `/robots.txt` | `app/robots.ts` | Libera Google, Bing e os robôs de IA (GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended, Applebot etc.) |
| `/sitemap.xml` | `app/sitemap.ts` | Páginas com data de atualização e imagens |
| Meta tags de verificação | variáveis `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` e `NEXT_PUBLIC_BING_SITE_VERIFICATION` | Provar ao Google e ao Bing que o site é seu |
| IndexNow | `/indexnow-key.txt` e `npm run indexnow` | Avisa o Bing na hora que o site foi publicado ou mudou |
| Open Graph, manifest, geo tags, `<address>` no rodapé | vários | Compartilhamento, SEO local e semântica |

Enquanto `NEXT_PUBLIC_PERMITIR_INDEXACAO` não for `true`, o site fica fechado: `robots.txt` bloqueia todos os robôs e as páginas levam `noindex`.

Quando mudar textos, atualize `atualizadoEm` em `lib/site.ts`.

## Passo a passo para indexar

### 1. Publicar o site

1. Publique na Vercel (ou outra hospedagem com Node).
2. Configure as variáveis de ambiente de produção:
   - `NEXT_PUBLIC_SITE_URL=https://www.seudominio.com.br` (o domínio final, com https)
   - `NEXT_PUBLIC_PERMITIR_INDEXACAO=true`
   - `INDEXNOW_KEY=` uma chave gerada uma vez: `node -e "console.log(crypto.randomUUID())"`
3. Abra `https://www.seudominio.com.br/robots.txt` e confira que aparece `Allow: /` e o `Sitemap:`.

### 2. Google Search Console

1. Acesse https://search.google.com/search-console e clique em **Adicionar propriedade**.
2. A opção recomendada é **Domínio**, verificada por um registro TXT no DNS. Ela cobre www e sem www, e não precisa mexer no código.
   - A alternativa é **Prefixo do URL** → **Tag HTML**. Copie só o valor de `content="..."` para `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, publique de novo e clique em Verificar.
3. Em **Sitemaps**, envie `sitemap.xml`.
4. Em **Inspeção de URL**, cole a página inicial e clique em **Solicitar indexação**.

### 3. Bing Webmaster Tools (alimenta o Copilot e o ChatGPT Search)

1. Acesse https://www.bing.com/webmasters.
2. O caminho mais rápido é **Importar do Google Search Console**: verifica e já traz o sitemap.
   - A alternativa é **Meta tag**: copie o valor de `msvalidate.01` para `NEXT_PUBLIC_BING_SITE_VERIFICATION` e publique de novo.
3. Em **Sitemaps**, confira que `https://www.seudominio.com.br/sitemap.xml` está lá.
4. No seu computador, com as mesmas variáveis da produção, rode:

   ```powershell
   $env:NEXT_PUBLIC_SITE_URL="https://www.seudominio.com.br"; $env:INDEXNOW_KEY="sua-chave"; npm run indexnow
   ```

   Rode de novo sempre que mudar o conteúdo do site.

### 4. Perfis da loja (o que mais pesa para IA e busca local)

As IAs cruzam o site com estes perfis. Use **exatamente** o mesmo nome, endereço e telefone em todos:

- **Perfil da Empresa no Google** (Google Business Profile): categoria "Loja de celulares", horário, fotos, link do site, e peça avaliações aos clientes.
- **Bing Places for Business** (https://www.bingplaces.com): dá para importar do Google.
- **Apple Business Connect** (https://businessconnect.apple.com): aparece no Mapas da Apple e na Siri.
- **Instagram**: coloque o link do site na bio.

### 5. Conferir

- Teste de dados estruturados: https://search.google.com/test/rich-results e https://validator.schema.org
- Depois de 2 a 4 semanas, pergunte ao ChatGPT, Perplexity, Copilot e Gemini: "onde comprar iPhone seminovo em União da Vitória?" e "o que é a iHub Brasil?".

## Observações

- **Estrelas no resultado do Google:** o Google não mostra estrelas para avaliações que a loja publica sobre si mesma. Os dados de avaliação continuam úteis para Bing e IAs, mas as estrelas do Google vêm do Perfil da Empresa.
- **FAQ no resultado do Google:** desde 2023 o Google só exibe FAQ expandido para sites de governo e saúde. O FAQ estruturado continua sendo lido por Bing e IAs.
- **Horário de funcionamento:** não está no site porque não estava no original. Se quiser, envie o horário e eu adiciono à página e aos dados estruturados.
- **CNPJ:** preencha em `lib/site.ts`. Ele aparece no rodapé, no JSON-LD e no `llms.txt`, e reforça a confiança.
