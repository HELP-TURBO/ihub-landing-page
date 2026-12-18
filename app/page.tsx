import type { Metadata } from "next";
import { PaginaInicial } from "@/components/PaginaInicial";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return <PaginaInicial foco="geral" />;
}
