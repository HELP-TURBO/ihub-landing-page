import { site } from "./site";

const { endereco: e, parcelasMax } = site;
const [garantiaNumero, garantiaUnidade] = site.garantiaSeminovo.split("\u00A0");

/** Mensagens pré-preenchidas do WhatsApp para cada origem/foco. */
export const mensagens = {
  geral: "Olá! Vim pela página da iHub e gostaria de conhecer as condições para comprar meu iPhone.",
  troca: "Olá! Gostaria de saber quanto vale meu iPhone na troca por outro aparelho.",
  seminovo:
    "Olá! Estou procurando um iPhone seminovo e gostaria de conhecer as opções e condições de compra.",
  novo: "Olá! Tenho interesse em um iPhone novo, lacrado, e gostaria de consultar as condições.",
} as const;

export type Foco = keyof typeof mensagens;
export const FOCOS = ["geral", "troca", "seminovo", "novo"] as const satisfies readonly Foco[];
export const FOCOS_ALTERNATIVOS = ["troca", "seminovo", "novo"] as const;
export const ehFoco = (v: unknown): v is Foco =>
  typeof v === "string" && (FOCOS as readonly string[]).includes(v);

export const modelos = [
  { numero: "18", modelos: ["iPhone 18 Pro", "iPhone 18 Pro Max"] },
  { numero: "17", modelos: ["iPhone 17", "iPhone 17e", "iPhone 17 Pro", "iPhone 17 Pro Max"] },
  {
    numero: "16",
    modelos: ["iPhone 16", "iPhone 16e", "iPhone 16 Plus", "iPhone 16 Pro", "iPhone 16 Pro Max"],
  },
  { numero: "15", modelos: ["iPhone 15", "iPhone 15 Plus", "iPhone 15 Pro", "iPhone 15 Pro Max"] },
  { numero: "14", modelos: ["iPhone 14", "iPhone 14 Plus", "iPhone 14 Pro", "iPhone 14 Pro Max"] },
  { numero: "13", modelos: ["iPhone 13", "iPhone 13 mini", "iPhone 13 Pro", "iPhone 13 Pro Max"] },
  { numero: "12", modelos: ["iPhone 12", "iPhone 12 mini", "iPhone 12 Pro", "iPhone 12 Pro Max"] },
  { numero: "11", modelos: ["iPhone 11", "iPhone 11 Pro", "iPhone 11 Pro Max"] },
  { numero: "Air", modelos: ["iPhone Air"] },
  { numero: "Duo", modelos: ["iPhone Duo"] },
  { numero: "SE", modelos: ["iPhone SE"] },
  { numero: "Outro", modelos: ["Outro modelo"] },
] as const;

export type GrupoModelo = (typeof modelos)[number];

export const capacidades = ["64 GB", "128 GB", "256 GB", "512 GB", "1 TB", "Não sei"] as const;
export const estados = ["Sem marcas", "Marcas de uso", "Com defeito ou trinca"] as const;

/** Caminho da foto do aparelho (ex.: "iPhone 15 Pro" → /img/aparelhos/iphone-15-pro.webp). */
export function fotoAparelho(modelo?: string): string {
  const arquivo = modelo?.startsWith("iPhone ")
    ? modelo.toLowerCase().replaceAll(" ", "-")
    : "iphone-silhueta";
  return `/img/aparelhos/${arquivo}.webp`;
}

export const cabecalho = {
  botao: "Chamar no WhatsApp",
  inicio: `${site.nome}, início da página`,
  local: `${e.cidade}/${e.uf}`,
};

export const heroSobretitulo = "Seu próximo nível começa aqui";
export const heroNota = "Consulte as condições de hoje, sem compromisso.";

export const hero: Record<Foco, { titulo: string; texto: string; botao: string }> = {
  geral: {
    titulo: "Seu iPhone está mais perto do que você imagina.",
    texto: `Novos e seminovos. Use seu iPhone como entrada e parcele a diferença em até ${parcelasMax}x.`,
    botao: "Quero meu iPhone",
  },
  troca: {
    titulo: "Quanto vale o iPhone que está na sua mão?",
    texto: `Ele pode ser a entrada do iPhone que você quer. Receba uma estimativa e parcele a diferença em até ${parcelasMax}x.`,
    botao: "Descobrir quanto vale meu iPhone",
  },
  seminovo: {
    titulo: "A experiência Apple que você deseja, com uma escolha inteligente.",
    texto: `Testados, com a saúde da bateria informada e ${site.garantiaSeminovo} de garantia. Use seu iPhone como entrada.`,
    botao: "Quero meu iPhone seminovo",
  },
  novo: {
    titulo: "A sensação de abrir um iPhone novo é única.",
    texto: `Na caixa, lacrado. Use seu iPhone como entrada e parcele a diferença em até ${parcelasMax}x.`,
    botao: "Quero meu iPhone lacrado",
  },
};

export const destaques = [
  { desenho: "estrelas", titulo: "5 estrelas", texto: "no Google" },
  { desenho: "loja", titulo: "Loja física", texto: `em ${e.cidade}` },
  { desenho: "cartoes", titulo: `${parcelasMax}x`, texto: "no cartão" },
  { desenho: "envio", titulo: "Envio", texto: "para todo o Brasil" },
] as const;

export const troca = {
  titulo: "Você não precisa começar do zero.",
  texto: "Avaliamos seu iPhone atual e o valor entra como parte do pagamento.",
  hoje: { titulo: "Seu atual", texto: "Pode virar entrada" },
  diferenca: { titulo: "Só a diferença", texto: `em até ${parcelasMax}x no cartão` },
  novo: { titulo: "Seu iPhone", texto: "Novo ou seminovo" },
  botao: "Descobrir quanto vale hoje",
};

export const opcoes = {
  titulo: "Encontre o iPhone que combina com o seu momento.",
  itens: [
    {
      origem: "seminovo" as const,
      nome: "seminovo-azul" as const,
      foco: "object-[38%_0%]",
      titulo: "Seminovos",
      texto: "A experiência Apple que você deseja, com uma escolha inteligente.",
      botao: "Quero um seminovo",
    },
    {
      origem: "novo" as const,
      nome: "novos-caixas" as const,
      foco: "object-[50%_45%]",
      titulo: "Novos e lacrados",
      texto: "A sensação de abrir um iPhone novo é única.",
      botao: "Quero um lacrado",
    },
  ],
};

export const avaliador = {
  titulo: "Descubra quanto seu iPhone pode valer hoje.",
  texto: "Três perguntas rápidas, sem compromisso.",
  modelo: { rotulo: "Qual é o seu iPhone?", versao: "Qual versão?" },
  capacidade: { rotulo: "Quanto de memória?" },
  estado: { rotulo: "Como ele está?" },
  palco: {
    vazio: "Seu iPhone",
    dica: "Escolha o número para ver o aparelho.",
    outro: "Seu aparelho",
  },
  botao: "Receber minha avaliação",
  direto: "Prefiro falar direto com a equipe",
  nota: "O valor inicial é uma estimativa. A avaliação definitiva depende do teste do aparelho.",
};

export const confianca = {
  titulo: "Mais do que comprar um iPhone, comprar com confiança.",
  atendimento: {
    titulo: "Atendimento personalizado",
    texto: "Você conversa com a equipe da loja.",
  },
  garantia: {
    numero: garantiaNumero,
    titulo: `${garantiaUnidade} de garantia`,
    texto: "Nos seminovos, conforme as condições aplicáveis.",
  },
  bateria: {
    titulo: "Seminovos testados",
    texto: "Com transparência sobre a saúde da bateria.",
  },
};

export const depoimentos = {
  titulo: "Quem escolheu a iHub sabe a diferença.",
  nota: site.google.nota,
  total: `${site.google.avaliacoes} avaliações no Google`,
  estrelas: "5 de 5 estrelas",
  fonte: "Avaliação no Google",
  lista: "Avaliações de clientes",
  botao: "Conversar com a iHub",
  itens: [
    {
      nome: "Douglas Estacio",
      cor: "#1f4693",
      texto:
        "Produtos de qualidade, preços justos e total transparência durante a negociação. [...] Recomendo a todos que procuram um iPhone com segurança e tranquilidade.",
    },
    {
      nome: "Maria Luiza Zaionc",
      cor: "#8a5a14",
      texto:
        "Eu sou suspeita pra falar porque já fiz 3 compras com eles, mas todas as experiências foram impecáveis! [...] É aquele lugar que você compra uma vez e já sabe onde vai voltar nas próximas.",
    },
    {
      nome: "Lawryeny Rogenski de Faria",
      cor: "#5c6bc0",
      texto:
        "Atendimento impecável, preços ótimos e muita confiança na negociação. Dá para perceber o comprometimento com o cliente. Super recomendo a loja para quem procura confiança, bom preço e um atendimento diferenciado!",
    },
    {
      nome: "Otávio Daniel de Oliveira",
      cor: "#7e57c2",
      texto:
        "Ótimo atendimento, peças e produtos de qualidade, já estou fazendo minha terceira atualização de iPhone e indico de olhos fechados!",
    },
    {
      nome: "Letícia Faganello",
      cor: "#1f7a6d",
      texto:
        "Loja nota 10! Comprei meu celular lá, fui super bem atendida e fiquei muito satisfeita.",
    },
  ],
};

export const presenca = {
  titulo: "Perto de você, mesmo quando você está longe.",
  perto: {
    titulo: "Na loja",
    linhas: [e.rua, `${e.bairro}, ${e.cidade}/${e.uf}`],
    texto: "Leve seu iPhone para avaliar e veja os aparelhos de perto.",
  },
  longe: {
    titulo: "Na sua casa",
    linhas: ["Enviamos para todo o Brasil, com frete e prazo informados antes do pagamento."],
    texto: "Peça fotos e vídeos do aparelho antes de fechar a compra.",
  },
};

export const duvidas = {
  titulo: "Dúvidas",
  itens: [
    {
      pergunta: "Como funciona a avaliação do meu aparelho?",
      resposta:
        "Você conta o modelo e o estado pelo WhatsApp e recebe uma estimativa. O valor definitivo sai depois do teste do aparelho. Se ele tiver defeito ou tela trincada, conte na conversa para saber se entra na troca.",
    },
    {
      pergunta: "Posso parcelar a compra?",
      resposta: `Sim, em até ${parcelasMax}x no cartão. O parcelado tem acréscimo em relação ao valor à vista, e você recebe os dois valores antes de decidir.`,
    },
    {
      pergunta: "Os iPhones seminovos têm garantia?",
      resposta: `Sim, ${site.garantiaSeminovo} de garantia, conforme as condições aplicáveis. Os seminovos são testados e você sabe a saúde da bateria antes de comprar.`,
    },
    {
      pergunta: "Vocês vendem iPhone novo e lacrado?",
      resposta: `Sim, iPhones novos na caixa, lacrados. Você pode usar seu iPhone atual como entrada e parcelar a diferença em até ${parcelasMax}x no cartão.`,
    },
    {
      pergunta: "Onde fica a loja da iHub?",
      resposta: `Na ${e.rua}, ${e.bairro}, ${e.cidade}/${e.uf}, CEP ${e.cep}. Você pode levar seu iPhone para avaliar e ver os aparelhos de perto.`,
    },
    {
      pergunta: "Vocês enviam para outras cidades?",
      resposta:
        "Sim, enviamos para todo o Brasil. O frete e o prazo são informados antes do pagamento, e você pode pedir fotos e vídeos do aparelho antes de fechar a compra.",
    },
  ],
};

export const ctaFinal = {
  titulo: "Vamos encontrar o seu iPhone?",
  texto:
    "Conte o que você procura e consulte as condições de hoje, com ou sem aparelho na troca. Sem compromisso.",
  botao: "Quero meu iPhone",
};

export const rodape = {
  cnpj: "CNPJ",
  endereco: `${e.rua}, ${e.bairro}, ${e.cidade}/${e.uf}, CEP ${e.cep}`,
  whatsapp: "WhatsApp",
  privacidade: "Política de privacidade",
  termos: "Termos de uso",
  cookies: "Preferências de cookies",
  aviso: "A iHub Brasil é uma loja independente, sem vínculo com a Apple Inc. iPhone é marca da Apple Inc.",
};

export const avisoCookies = {
  titulo: "Aviso de cookies",
  texto:
    "Usamos cookies para medir os anúncios que trazem você até aqui. Se recusar, registramos só a visita e os cliques, sem cookies.",
  politica: "Saiba mais",
  aceitar: "Aceitar",
  recusar: "Recusar",
};

export const botaoBarraMobile = "Quero meu iPhone";
