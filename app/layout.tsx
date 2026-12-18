import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { SmoothScroll } from "@/components/SmoothScroll";
import { openGraphBase } from "@/lib/seo";
import { site } from "@/lib/site";
import "./globals.css";

// Mesmos arquivos de fonte do site original (Inter e Inter Tight, variáveis).
const inter = localFont({
  src: "./fonts/inter-variable.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

const interTight = localFont({
  src: "./fonts/inter-tight-variable.woff2",
  variable: "--font-inter-tight",
  weight: "100 900",
  display: "swap",
});

// Até ~160 caracteres, que é o que o Google mostra no resultado.
const descricao =
  "Loja de iPhone em União da Vitória/PR: novos lacrados, seminovos com 3 meses de garantia e troca do seu iPhone como entrada, em até 18x. Envio para todo o Brasil.";

const { verificacao } = site;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "iHub Brasil | iPhone novo, seminovo e troca em União da Vitória/PR",
    template: "%s | iHub Brasil",
  },
  description: descricao,
  applicationName: site.nome,
  authors: [{ name: site.nome, url: site.url }],
  creator: site.nome,
  publisher: site.nome,
  category: "shopping",
  keywords: [
    "iPhone União da Vitória",
    "loja de iPhone",
    "iPhone seminovo",
    "iPhone novo lacrado",
    "troca de iPhone",
    "avaliação de iPhone usado",
    "iPhone parcelado",
    "iHub Brasil",
  ],
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    ...openGraphBase,
    url: "/",
    title: "Seu iPhone está mais perto do que você imagina.",
    description: "Chame a iHub no WhatsApp e descubra as suas condições.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Seu iPhone está mais perto do que você imagina.",
    description: "Chame a iHub no WhatsApp e descubra as suas condições.",
    images: ["/og-image.jpg"],
  },
  robots: site.permitirIndexacao
    ? {
        index: true,
        follow: true,
        googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
      }
    : { index: false, follow: false },
  verification: {
    ...(verificacao.google ? { google: verificacao.google } : {}),
    ...(verificacao.bing ? { other: { "msvalidate.01": verificacao.bing } } : {}),
  },
  // SEO local: região e coordenadas da loja.
  other: {
    "geo.region": `BR-${site.endereco.uf}`,
    "geo.placename": site.endereco.cidade,
    "geo.position": `${site.endereco.lat};${site.endereco.lng}`,
    ICBM: `${site.endereco.lat}, ${site.endereco.lng}`,
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#070A13",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${interTight.variable}`}>
      <body>
        {children}
        <SmoothScroll />
      </body>
    </html>
  );
}
