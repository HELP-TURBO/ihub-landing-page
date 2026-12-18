import Link from "next/link";
import type { ReactNode } from "react";
import { rodape } from "@/lib/conteudo";
import { site } from "@/lib/site";

const LINK = "underline decoration-white/40 underline-offset-4 hover:decoration-white";

/** Moldura das páginas de política de privacidade e termos de uso. */
export function PaginaLegal({ children }: { children: ReactNode }) {
  return (
    <>
      <header className="sobre-noite sticky top-0 z-40 bg-noite">
        <div className="conteudo flex h-16 items-center justify-between gap-4">
          <Link href="/" aria-label="Voltar para a página da iHub Brasil" className="flex min-h-11 items-center">
            <img src="/brand/logo-ihub-branca.svg" alt="" width={96} height={50} className="w-21 min-[22.5rem]:w-24" />
          </Link>
          <Link
            href="/"
            className="inline-flex min-h-11 items-center text-[0.9375rem] text-nevoa underline decoration-white/30 underline-offset-4 hover:text-white"
          >
            Voltar ao site
          </Link>
        </div>
      </header>
      <main className="pt-10 pb-16 sm:pt-12 sm:pb-20 lg:pt-16">
        <div className="mx-auto w-full max-w-[44rem] px-5 md:px-8">{children}</div>
      </main>
      <footer className="sobre-noite bg-noite py-8 text-[0.9375rem] text-nevoa">
        <div className="conteudo flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {site.razaoSocial}
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-1 text-white">
            <li>
              <Link href="/politica-de-privacidade" className={`inline-flex min-h-11 items-center ${LINK}`}>
                {rodape.privacidade}
              </Link>
            </li>
            <li>
              <Link href="/termos-de-uso" className={`inline-flex min-h-11 items-center ${LINK}`}>
                {rodape.termos}
              </Link>
            </li>
          </ul>
        </div>
      </footer>
    </>
  );
}
