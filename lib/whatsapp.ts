import { mensagens, type Foco } from "./conteudo";
import { site } from "./site";

/** Monta o link do WhatsApp. O texto é sempre codificado com encodeURIComponent. */
export function linkWhatsapp(origem: Foco, texto: string = mensagens[origem]): string {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(texto)}`;
}

/** Mensagem do avaliador, montada só com valores das listas fixas do site. */
export function mensagemAvaliacao(modelo: string, capacidade: string, estado: string): string {
  const detalhes = [capacidade === "Não sei" ? "" : capacidade, estado.toLowerCase()].filter(
    Boolean,
  );
  if (!modelo && !detalhes.length) return mensagens.troca;
  const aparelho =
    modelo === "Outro modelo" ? "iPhone (modelo fora da lista)" : modelo || "iPhone";
  return `Olá! Gostaria de saber quanto vale meu ${[aparelho, ...detalhes].join(", ")}, na troca por outro aparelho.`;
}
