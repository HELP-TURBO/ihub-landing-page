import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PaginaInicial } from "@/components/PaginaInicial";
import { FOCOS_ALTERNATIVOS, ehFoco, hero } from "@/lib/conteudo";
import { openGraphBase } from "@/lib/seo";

/**
 * Variações da landing para anúncios (/?foco=troca|seminovo|novo).
 * O proxy.ts reescreve "/?foco=x" para cá, sem mudar a URL que o visitante vê,
 * então cada variação sai pronta do servidor (sem piscar o texto do topo).
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return FOCOS_ALTERNATIVOS.map((foco) => ({ foco }));
}

type Props = { params: Promise<{ foco: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { foco } = await params;
  if (!ehFoco(foco)) return {};
  return {
    openGraph: { ...openGraphBase, url: "/", title: hero[foco].titulo, description: hero[foco].texto },
    alternates: { canonical: "/" },
    robots: { index: false, follow: true },
  };
}

export default async function PaginaFoco({ params }: Props) {
  const { foco } = await params;
  if (!ehFoco(foco) || foco === "geral") notFound();
  return <PaginaInicial foco={foco} />;
}
