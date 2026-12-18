/* SVGs idênticos aos do site original. */
import type { ReactNode } from "react";

type Props = { className?: string };

const Traco = ({ className = "size-5", children }: Props & { children: ReactNode }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

export const IconeWhatsapp = ({ className = "size-5" }: Props) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
  </svg>
);

export const IconeLocal = (p: Props) => (
  <Traco {...p}>
    <path d="M12 21s7-6.1 7-11.5a7 7 0 1 0-14 0C5 14.900 12 21 12 21Z" />
    <circle cx="12" cy="9.500" r="2.500" />
  </Traco>
);

export const IconeSetaBaixo = (p: Props) => (
  <Traco {...p}>
    <path d="m6 9 6 6 6-6" />
  </Traco>
);

export const IconeSeta = (p: Props) => (
  <Traco {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </Traco>
);

export const IconeCheck = (p: Props) => (
  <Traco {...p}>
    <path d="m5 12.500 4.500 4.500L19 7.500" />
  </Traco>
);

export const IconeFechar = (p: Props) => (
  <Traco {...p}>
    <path d="M6 6l12 12M18 6 6 18" />
  </Traco>
);

const ESTRELA =
  "M12 1.800l3.100 6.500 7.100.900-5.200 4.900 1.300 7.100L12 17.800l-6.300 3.400 1.300-7.100L1.800 9.200l7.100-.900z";

export const Estrelas = ({ className = "h-5" }: Props) => (
  <svg className={`w-auto ${className}`} viewBox="0 0 128 24" fill="currentColor" aria-hidden="true">
    {[0, 1, 2, 3, 4].map((i) => (
      <path key={i} transform={`translate(${i * 26})`} d={ESTRELA} />
    ))}
  </svg>
);

export const LogoGoogle = ({ className = "size-5" }: Props) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
    <path
      fill="#4285F4"
      d="M23.490 12.270c0-.790-.070-1.540-.190-2.270H12v4.510h6.470c-.290 1.480-1.140 2.730-2.400 3.580v3h3.860c2.260-2.090 3.560-5.170 3.560-8.820z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.240 0 5.950-1.080 7.930-2.910l-3.860-3c-1.080.720-2.450 1.160-4.070 1.160-3.130 0-5.780-2.110-6.730-4.960H1.290v3.090C3.260 21.300 7.310 24 12 24z"
    />
    <path
      fill="#FBBC05"
      d="M5.270 14.290c-.250-.720-.380-1.490-.380-2.290s.140-1.570.380-2.290V6.620H1.290C.470 8.240 0 10.060 0 12s.470 3.760 1.290 5.380l3.980-3.090z"
    />
    <path
      fill="#EA4335"
      d="M12 4.750c1.770 0 3.350.610 4.600 1.800l3.420-3.420C17.950 1.190 15.240 0 12 0 7.310 0 3.260 2.700 1.290 6.620l3.980 3.090c.950-2.850 3.600-4.960 6.730-4.960z"
    />
  </svg>
);

/* ---------- Desenhos dos destaques do topo ---------- */

const DesenhoEstrelas = ({ className }: Props) => (
  <svg className={className} viewBox="0 0 96 44" aria-hidden="true">
    {(
      [
        [2, 20, 0.62, -16],
        [19, 9, 0.78, -8],
        [36.5, 3, 0.96, 0],
        [58.5, 9, 0.78, 8],
        [79, 20, 0.62, 16],
      ] as const
    ).map(([x, y, s, r]) => (
      <path
        key={x}
        fill="var(--color-ouro)"
        transform={`translate(${x} ${y}) scale(${s}) rotate(${r} 12 12)`}
        d={ESTRELA}
      />
    ))}
  </svg>
);

const DesenhoLoja = ({ className }: Props) => (
  <svg className={className} viewBox="0 0 96 44" aria-hidden="true">
    <path d="M22 18h52v24H22z" fill="#1b2750" />
    <path d="M27 23h24v13H27z" fill="var(--color-ouro)" opacity=".9" />
    <path d="M56 23h12v19H56z" fill="#0a112d" stroke="var(--color-ouro)" strokeWidth="1.200" />
    <circle cx="65" cy="33" r="1" fill="var(--color-ouro)" />
    <path
      d="M31 36V28.500a1.200 1.200 0 0 1 1.200-1.200h2.600a1.200 1.200 0 0 1 1.200 1.200V36M41 36V28.500a1.200 1.200 0 0 1 1.200-1.200h2.600a1.200 1.200 0 0 1 1.200 1.200V36"
      fill="#0a112d"
    />
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <path
        key={i}
        d={`M${21 + i * 9} 4h9l${i < 3 ? 0 : 0.8} 12a4.500 4.500 0 0 1-9 0z`}
        fill={i % 2 ? "#f7ead0" : "var(--color-ouro)"}
      />
    ))}
    <path d="M14 42.500h68" stroke="var(--color-ouro)" strokeWidth="1.400" strokeLinecap="round" />
  </svg>
);

const DesenhoCartoes = ({ className }: Props) => (
  <svg className={className} viewBox="0 0 96 44" aria-hidden="true">
    <rect x="25" y="9" width="46" height="29" rx="4" fill="#2c3a68" transform="translate(-12 1) rotate(-20 48 24)" />
    <rect x="25" y="9" width="46" height="29" rx="4" fill="#8c7448" transform="translate(-4 -1) rotate(-7 48 24)" />
    <g transform="translate(7 1) rotate(7 48 24)">
      <rect x="25" y="9" width="46" height="29" rx="4" fill="var(--color-ouro)" />
      <rect x="30" y="17" width="8" height="6.500" rx="1.400" fill="#0a112d" opacity=".8" />
      <path d="M30 31h14M60 31h6" stroke="#0a112d" strokeWidth="2" strokeLinecap="round" opacity=".55" />
    </g>
  </svg>
);

const DesenhoEnvio = ({ className }: Props) => (
  <svg className={className} viewBox="0 0 96 44" aria-hidden="true">
    <path d="m54 2 21 9-21 9-21-9z" fill="#f7dfae" />
    <path d="m33 11 21 9v22.500l-21-9z" fill="var(--color-ouro)" />
    <path d="m75 11-21 9v22.500l21-9z" fill="#a98a52" />
    <path d="m41 7.600 5-2.200 21 9-5 2.200z" fill="#2c3a68" />
    <path d="m62 16.600 5-2.200v8l-5 2.200z" fill="#1b2750" />
    <path
      d="M14 18h12M5 25.500h21M17 33h9"
      stroke="var(--color-ouro)"
      strokeWidth="1.800"
      strokeLinecap="round"
      opacity=".7"
    />
  </svg>
);

export const desenhos = {
  estrelas: DesenhoEstrelas,
  loja: DesenhoLoja,
  cartoes: DesenhoCartoes,
  envio: DesenhoEnvio,
};

export const DesenhoBateria = () => (
  <svg viewBox="0 0 240 84" className="w-full max-w-70" aria-hidden="true">
    <defs>
      <linearGradient id="carga" x1="0" x2="1">
        <stop stopColor="#0a112d" />
        <stop offset="1" stopColor="#3f6fd1" />
      </linearGradient>
      <clipPath id="celulas">
        {Array.from({ length: 12 }, (_, i) => (
          <rect key={i} x={13 + i * 16.5} y="13" width="11.500" height="58" rx="4" />
        ))}
      </clipPath>
    </defs>
    <rect x="2" y="2" width="220" height="80" rx="20" fill="none" stroke="#0a112d" strokeWidth="3" />
    <path d="M230 30v24" stroke="#0a112d" strokeWidth="6" strokeLinecap="round" />
    <rect x="13" y="13" width="198" height="58" fill="url(#carga)" clipPath="url(#celulas)" />
  </svg>
);

export const SetaCaminho = () => (
  <svg viewBox="0 0 120 12" className="my-2 w-full" fill="none" aria-hidden="true">
    <path d="M0 6h116" stroke="url(#caminho)" strokeWidth="1.500" />
    <path
      d="m111 1.500 5.500 4.500-5.500 4.500"
      stroke="var(--color-ouro)"
      strokeWidth="1.500"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <defs>
      <linearGradient id="caminho" gradientUnits="userSpaceOnUse" x1="0" x2="116">
        <stop stopColor="var(--color-ouro)" stopOpacity="0" />
        <stop offset="1" stopColor="var(--color-ouro)" />
      </linearGradient>
    </defs>
  </svg>
);

/* ---------- Mapa do Brasil com rotas ---------- */

const CENTRO = [234.1, 329.9] as const;
const DESTINOS = [
  [145, 91.7],
  [184, 220.4],
  [260, 74.7],
  [266, 222.5],
  [360, 97.9],
  [360, 193.3],
  [279, 301.8],
  [233, 368.7],
] as const;

function curva([x, y]: readonly [number, number]): string {
  const [cx, cy] = CENTRO;
  const lado = x < cx ? -1 : 1;
  const d = Math.hypot(x - cx, y - cy) * 0.22;
  return `M${cx} ${cy}Q${((cx + x) / 2 + lado * d).toFixed(1)} ${((cy + y) / 2 - d * 0.4).toFixed(1)} ${x} ${y}`;
}

export const MapaRotas = ({ className }: Props) => (
  <div aria-hidden="true" className={className}>
    <img src="/img/brasil.svg" alt="" width={402} height={412} loading="lazy" decoding="async" className="w-full" />
    <svg viewBox="0 0 402 412" className="absolute inset-0 w-full" fill="none">
      {DESTINOS.map((p) => (
        <g key={p.join()}>
          <path
            className="rota"
            pathLength={1}
            d={curva(p)}
            stroke="var(--color-ouro)"
            strokeWidth="1.400"
            opacity=".85"
          />
          <circle cx={p[0]} cy={p[1]} r="3.600" fill="var(--color-ouro)" />
        </g>
      ))}
      <circle cx={CENTRO[0]} cy={CENTRO[1]} r="15" fill="var(--color-ouro)" opacity=".22" />
      <circle cx={CENTRO[0]} cy={CENTRO[1]} r="7" fill="var(--color-ouro)" stroke="#0a112d" strokeWidth="2" />
    </svg>
  </div>
);
