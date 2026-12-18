import Link from "next/link";

export default function NaoEncontrada() {
  return (
    <main className="sobre-noite brilho grid min-h-dvh place-items-center bg-noite px-5 text-center text-white">
      <div>
        <img src="/brand/logo-ihub-branca.svg" alt="iHub Brasil" width={120} height={62} className="mx-auto" />
        <h1 className="mt-10 text-[clamp(2rem,6vw,3.25rem)] font-bold">Página não encontrada.</h1>
        <p className="mt-4 text-nevoa">O endereço pode ter mudado ou não existe mais.</p>
        <Link
          href="/"
          className="mt-8 inline-flex min-h-15 items-center rounded-botao bg-ouro px-8 font-semibold text-marinho transition-colors hover:bg-ouro-claro"
        >
          Ir para o início
        </Link>
      </div>
    </main>
  );
}
