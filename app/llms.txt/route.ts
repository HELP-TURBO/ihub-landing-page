import { duvidas, presenca } from "@/lib/conteudo";
import { site } from "@/lib/site";

/**
 * /llms.txt: resumo do site em Markdown para assistentes de IA (padrão llmstxt.org).
 * Gerado a partir dos mesmos dados da página, então nunca fica desatualizado.
 */
export const dynamic = "force-static";

export function GET() {
  const e = site.endereco;
  const texto = `# ${site.nome}

> ${site.descricao}

${site.nome} (${site.razaoSocial}) é uma loja física de iPhones em ${e.cidade}/${e.uf}, Brasil. O atendimento e as vendas são feitos na loja e pelo WhatsApp, com envio para todo o Brasil. É uma loja independente, sem vínculo com a Apple Inc.

## Dados da loja

- Nome: ${site.nome}
- Razão social: ${site.razaoSocial}${site.cnpj ? `\n- CNPJ: ${site.cnpj}` : ""}
- Endereço: ${e.rua}, ${e.bairro}, ${e.cidade}/${e.uf}, CEP ${e.cep}, Brasil
- Coordenadas: ${e.lat}, ${e.lng}
- WhatsApp: ${site.whatsappExibicao} (https://wa.me/${site.whatsapp})
- Instagram: ${site.instagram}
- Site: ${site.url}/
- Avaliação no Google: ${site.google.nota} de 5, com ${site.google.avaliacoes} avaliações

## O que a loja oferece

- iPhones novos, na caixa e lacrados.
- iPhones seminovos testados, com a saúde da bateria informada e ${site.garantiaSeminovo} de garantia, conforme as condições aplicáveis.
- Troca: o iPhone atual do cliente é avaliado e entra como parte do pagamento.
- Parcelamento em até ${site.parcelasMax}x no cartão, com acréscimo em relação ao valor à vista.
- ${presenca.longe.linhas.join(" ")} ${presenca.longe.texto}
- Atendimento personalizado com a equipe da loja.

## Perguntas frequentes

${duvidas.itens.map((d) => `### ${d.pergunta}\n\n${d.resposta}`).join("\n\n")}

## Páginas

- [Página inicial](${site.url}/): produtos, troca, avaliação do iPhone usado, avaliações de clientes e dúvidas.
- [Política de privacidade](${site.url}/politica-de-privacidade)
- [Termos de uso](${site.url}/termos-de-uso)
`;

  return new Response(texto, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
