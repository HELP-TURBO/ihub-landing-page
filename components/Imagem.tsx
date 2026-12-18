/**
 * Fotos do site, servidas exatamente como foram entregues (WebP com duas
 * larguras cada, escolhidas pelo navegador via srcset/sizes).
 */
export const FOTOS = {
  "hero-iphones": {
    grande: [1066, 821],
    pequena: 640,
    alt: "Três iPhones em pé, um grafite, um dourado e um prateado, sobre fundo azul-escuro",
  },
  negociacao: {
    grande: [1086, 1448],
    pequena: 720,
    alt: "Aperto de mão sobre uma mesa com notebook, celulares e a caixa de um iPhone",
  },
  "seminovo-azul": {
    grande: [1536, 1024],
    pequena: 720,
    alt: "Traseira de um iPhone azul-claro sobre fundo grafite",
  },
  "novos-caixas": {
    grande: [1448, 1086],
    pequena: 720,
    alt: "Caixas de iPhone, com uma laranja em destaque na frente",
  },
  atendimento: {
    grande: [1199, 1312],
    pequena: 700,
    alt: "Atendente sorrindo e apertando a mão de uma pessoa, com a caixa de um iPhone sobre a mesa",
  },
  fachada: {
    grande: [502, 669],
    pequena: 400,
    alt: "Fachada azul da iHub Brasil, com a porta aberta e a vitrine ao fundo",
  },
  "iphones-caixas": {
    grande: [1672, 941],
    pequena: 900,
    alt: "Seis iPhones de cores diferentes em pé entre caixas brancas e pretas, sobre fundo azul-escuro",
  },
} as const;

export type NomeFoto = keyof typeof FOTOS;

export function srcSetFoto(nome: NomeFoto): string {
  const { pequena, grande } = FOTOS[nome];
  return `/img/${nome}-${pequena}.webp ${pequena}w, /img/${nome}-${grande[0]}.webp ${grande[0]}w`;
}

type Props = { nome: NomeFoto; sizes: string; prioridade?: boolean; className?: string };

export function Imagem({ nome, sizes, prioridade = false, className }: Props) {
  const foto = FOTOS[nome];
  return (
    <img
      {...(prioridade ? { fetchPriority: "high" as const } : { loading: "lazy" as const, decoding: "async" as const })}
      src={`/img/${nome}-${foto.pequena}.webp`}
      srcSet={srcSetFoto(nome)}
      sizes={sizes}
      width={foto.grande[0]}
      height={foto.grande[1]}
      alt={foto.alt}
      className={className}
    />
  );
}

/** Foto de um aparelho (fundo transparente). */
export function FotoAparelho({ src, className }: { src: string; className?: string }) {
  return (
    <img
      src={src}
      alt=""
      width={560}
      height={1040}
      loading="lazy"
      decoding="async"
      className={`w-auto max-w-none drop-shadow-[0_20px_22px_rgb(0_0_0/0.45)] ${className ?? ""}`}
    />
  );
}
