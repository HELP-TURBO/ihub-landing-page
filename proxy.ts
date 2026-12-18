import { NextResponse, type NextRequest } from "next/server";

const FOCOS = new Set(["troca", "seminovo", "novo"]);

/**
 * Mantém os links de anúncio no formato original (/?foco=troca) servindo a
 * variação já pronta em /foco/troca. Só aceita valores da lista acima.
 */
export function proxy(request: NextRequest) {
  const foco = request.nextUrl.searchParams.get("foco");
  if (foco && FOCOS.has(foco)) {
    const url = request.nextUrl.clone();
    url.pathname = `/foco/${foco}`;
    return NextResponse.rewrite(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: "/",
};
