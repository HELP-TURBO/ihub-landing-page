import Link from "next/link";
import { site } from "@/lib/site";

export const TERMOS_ATUALIZADOS_EM = "18/12/2026";

const e = site.endereco;
const linkWhats = `https://wa.me/${site.whatsapp}`;

/** Texto dos termos de uso (usado na página e na janela da landing). */
export function TermosUso({ dentroDeJanela = false }: { dentroDeJanela?: boolean }) {
  return (
    <article className="documento">
      <h1 className="mb-3 text-[clamp(1.875rem,6vw,2.5rem)] leading-[1.1] font-bold">Termos de uso</h1>
      <p className="text-ardosia">Atualizados em {TERMOS_ATUALIZADOS_EM}.</p>

      <h2>1. Sobre estes termos</h2>
      <p>
        Estes termos valem para quem usa o site da {site.nome} ({site.razaoSocial}
        {site.cnpj ? `, CNPJ ${site.cnpj}` : ""}), loja localizada na {e.rua}, {e.bairro}, {e.cidade}/{e.uf}, CEP{" "}
        {e.cep}. Ao navegar no site, você concorda com eles. Se não concordar, não use o site.
      </p>

      <h2>2. Para que serve o site</h2>
      <p>
        O site apresenta a loja, os aparelhos que vendemos (novos e seminovos) e a possibilidade de usar o seu iPhone
        como parte do pagamento. Ele não faz vendas nem cobranças: o atendimento, a negociação e a compra acontecem
        pelo WhatsApp ou na loja física.
      </p>

      <h2>3. Preços, estoque e imagens</h2>
      <ul>
        <li>Preços, condições de pagamento e disponibilidade são confirmados no atendimento e podem mudar sem aviso.</li>
        <li>As fotos do site são ilustrativas. Antes de fechar, você pode pedir fotos e vídeos do aparelho real.</li>
        <li>
          Parcelamento em até {site.parcelasMax}x no cartão, com acréscimo em relação ao valor à vista. Os dois
          valores são informados antes de você decidir.
        </li>
      </ul>

      <h2>4. Avaliação do seu aparelho</h2>
      <p>
        O avaliador do site e a primeira resposta no WhatsApp dão uma estimativa, não uma proposta definitiva. O
        valor final depende do teste do aparelho (funcionamento, estado, bateria e procedência). A loja pode recusar
        aparelhos com defeito, bloqueados, sem procedência comprovada ou com conta vinculada.
      </p>

      <h2>5. Envio para todo o Brasil</h2>
      <p>
        Frete e prazo são informados antes do pagamento. Os riscos e prazos de entrega seguem o que for combinado no
        atendimento e a legislação de defesa do consumidor.
      </p>

      <h2>6. Garantia</h2>
      <p>
        Os seminovos têm {site.garantiaSeminovo} de garantia da loja, conforme as condições informadas na compra. Os
        aparelhos novos têm a garantia legal prevista no Código de Defesa do Consumidor e, quando aplicável, a
        garantia do fabricante. A garantia não cobre danos causados por queda, líquidos, mau uso ou reparo feito por
        terceiros.
      </p>

      <h2>7. Direito de arrependimento</h2>
      <p>
        Nas compras feitas fora da loja física (por exemplo, pelo WhatsApp com envio), você pode desistir em até 7
        dias a partir do recebimento, conforme o art. 49 do Código de Defesa do Consumidor. Para isso, fale com a
        loja pelo WhatsApp.
      </p>

      <h2>8. Uso adequado</h2>
      <p>
        Não é permitido usar o site para fins ilegais, tentar acessar áreas ou sistemas sem autorização, interferir
        no funcionamento do site, copiar o conteúdo de forma automatizada ou se passar pela {site.nome}.
      </p>

      <h2>9. Marcas e conteúdo</h2>
      <p>
        A {site.nome} é uma loja independente, sem vínculo com a Apple Inc. iPhone e Apple são marcas da Apple Inc.
        Textos, fotos, logotipo e layout do site pertencem à {site.nome} ou são usados com autorização, e não podem
        ser reproduzidos sem permissão.
      </p>

      <h2>10. Links para outros sites</h2>
      <p>
        O site leva você ao WhatsApp e pode citar outros serviços, como o Google. Esses serviços têm termos e
        políticas próprios, pelos quais a {site.nome} não responde.
      </p>

      <h2>11. Disponibilidade</h2>
      <p>
        Trabalhamos para manter o site no ar e com informações corretas, mas ele pode ficar fora do ar ou conter
        erros pontuais. Se encontrar alguma informação errada, avise a loja. Nada nestes termos limita os seus
        direitos como consumidor.
      </p>

      <h2>12. Privacidade</h2>
      <p>
        O uso dos seus dados é explicado na{" "}
        {dentroDeJanela ? "política de privacidade" : <Link href="/politica-de-privacidade">política de privacidade</Link>}.
      </p>

      <h2>13. Mudanças nestes termos</h2>
      <p>Podemos atualizar estes termos. A data no topo mostra a última versão.</p>

      <h2>14. Lei aplicável e foro</h2>
      <p>
        Estes termos seguem as leis brasileiras. Fica eleito o foro da comarca de {e.cidade}/{e.uf}, sem prejuízo do
        direito do consumidor de propor ações no foro do seu domicílio.
      </p>

      <h2>15. Contato</h2>
      <p>
        Dúvidas sobre estes termos: WhatsApp{" "}
        <a href={linkWhats} target="_blank" rel="noopener noreferrer">
          {site.whatsappExibicao}
        </a>{" "}
        ou na loja, na {e.rua}, {e.bairro}, {e.cidade}/{e.uf}.
      </p>
    </article>
  );
}
