import type { NextConfig } from "next";

const desenvolvimento = process.env.NODE_ENV !== "production";

/**
 * Content Security Policy.
 * - Scripts: só o próprio site e os domínios usados pelo Google Tag Manager,
 *   Google Ads/Analytics e Meta Pixel (carregados via GTM, com consentimento).
 * - 'unsafe-inline' em script-src é necessário porque as páginas são geradas
 *   de forma estática (sem nonce por requisição) e o Next.js injeta scripts
 *   inline de hidratação. 'unsafe-eval' só em desenvolvimento (React Refresh).
 * - frame-ancestors 'none' impede que o site seja embutido por terceiros
 *   (clickjacking).
 */
const csp = [
  "default-src 'self'",
  [
    "script-src 'self' 'unsafe-inline'",
    desenvolvimento ? "'unsafe-eval'" : "",
    "https://www.googletagmanager.com",
    "https://*.googletagmanager.com",
    "https://www.google-analytics.com",
    "https://googleads.g.doubleclick.net",
    "https://www.googleadservices.com",
    "https://www.google.com",
    "https://pagead2.googlesyndication.com",
    "https://connect.facebook.net",
  ]
    .filter(Boolean)
    .join(" "),
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self'",
  [
    "connect-src 'self'",
    "https://*.google-analytics.com",
    "https://*.analytics.google.com",
    "https://*.googletagmanager.com",
    "https://ad.doubleclick.net",
    "https://*.g.doubleclick.net",
    "https://google.com",
    "https://*.google.com",
    "https://www.googleadservices.com",
    "https://pagead2.googlesyndication.com",
    "https://www.google.com.br",
    "https://www.facebook.com",
    "https://connect.facebook.net",
  ].join(" "),
  "frame-src https://www.googletagmanager.com https://td.doubleclick.net https://www.facebook.com",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  desenvolvimento ? "" : "upgrade-insecure-requests",
]
  .filter(Boolean)
  .join("; ");

const cabecalhosSeguranca = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value:
      "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  async headers() {
    return [
      { source: "/:path*", headers: cabecalhosSeguranca },
      {
        source: "/:dir(img|brand)/:arquivo*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // Endereços da versão anterior do site
      {
        source: "/privacidade.html",
        destination: "/politica-de-privacidade",
        permanent: true,
      },
      {
        source: "/privacidade",
        destination: "/politica-de-privacidade",
        permanent: true,
      },
      { source: "/termos", destination: "/termos-de-uso", permanent: true },
    ];
  },
};

export default nextConfig;
