import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

const imagens = [
  "/og-image.jpg",
  "/img/hero-iphones-1066.webp",
  "/img/fachada-502.webp",
  "/img/seminovo-azul-1536.webp",
  "/img/novos-caixas-1448.webp",
  "/img/negociacao-1086.webp",
  "/img/atendimento-1199.webp",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(`${site.atualizadoEm}T00:00:00-03:00`);
  return [
    {
      url: `${site.url}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
      images: imagens.map((i) => `${site.url}${i}`),
    },
    { url: `${site.url}/politica-de-privacidade`, lastModified, changeFrequency: "yearly", priority: 0.2 },
    { url: `${site.url}/termos-de-uso`, lastModified, changeFrequency: "yearly", priority: 0.2 },
  ];
}
