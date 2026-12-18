import type { Metadata } from "next";
import { site } from "./site";

type OpenGraph = NonNullable<Metadata["openGraph"]>;

/**
 * Base do Open Graph. O Next substitui (não mescla) o openGraph de uma página
 * filha, então cada página espalha esta base e muda só título/descrição/url.
 */
export const openGraphBase = {
  type: "website",
  locale: "pt_BR",
  siteName: site.nome,
  images: [
    {
      url: "/og-image.jpg",
      width: 1200,
      height: 630,
      alt: "iHub Brasil: iPhones novos e seminovos em União da Vitória/PR",
    },
  ],
} satisfies OpenGraph;
