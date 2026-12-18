import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.nome,
    short_name: "iHub",
    description: site.descricao,
    lang: "pt-BR",
    start_url: "/",
    display: "browser",
    background_color: "#070A13",
    theme_color: "#070A13",
    icons: [
      { src: "/favicon.svg", type: "image/svg+xml", sizes: "any" },
      { src: "/apple-touch-icon.png", type: "image/png", sizes: "180x180" },
    ],
  };
}
