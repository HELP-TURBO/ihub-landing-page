import Link from "next/link";
import { site } from "@/lib/site";

export const POLITICA_ATUALIZADA_EM = "21/12/2026";

const e = site.endereco;
const linkWhats = `https://wa.me/${site.whatsapp}`;

/** Texto da política de privacidade (usado na página e na janela da landing). */
export function PoliticaPrivacidade({ dentroDeJanela = false }: { dentroDeJanela?: boolean }) {
  return (
    <article className="documento">
      <h1 className="mb-3 text-[clamp(1.875rem,6vw,2.5rem)] leading-[1.1] font-bold">Política de privacidade</h1>
      <p className="text-ardosia">Atualizada em {POLITICA_ATUALIZADA_EM}.</p>
      <p>
        Esta página explica o que acontece com os seus dados quando você visita o site da {site.nome} (
        {site.razaoSocial}
        {site.cnpj ? `, CNPJ ${site.cnpj}` : ""}), na {e.rua}, {e.bairro}, {e.cidade}/{e.uf}. A {site.nome} é a
        controladora dos dados tratados por meio deste site, nos termos da Lei Geral de Proteção de Dados (Lei
        13.709/2018).
      </p>

      <h2>O que você escolhe no avaliador</h2>
      <p>
        O modelo, a capacidade e o estado do seu iPhone servem para escrever a mensagem do WhatsApp. O site não
        grava essas respostas em um cadastro. Elas só chegam à loja se você enviar a mensagem.
      </p>
      <p>Quando a medição de anúncios está ativa, o modelo escolhido pode ir junto com o registro do clique.</p>

      <h2>Conversa no WhatsApp</h2>
      <p>
        Ao tocar em um botão de WhatsApp ou em “Receber minha avaliação”, você sai do site e abre uma conversa com a
        loja. A partir daí, vale também a política de privacidade do WhatsApp. A loja usa o que você enviar (como
        nome, telefone e dados do aparelho) para responder, fazer a avaliação, negociar e atender você.
      </p>

      <h2>Cookies e medição de anúncios</h2>
      <p>
        Quando a medição está ativa, o site mostra um aviso e pergunta se você aceita. Com o seu aceite, ferramentas
        de empresas como Google e Meta podem usar cookies para contar visitas e cliques vindos de anúncios. Se você
        recusar, os cookies de anúncio e análise não são gravados, e os que um aceite anterior tenha gravado são
        apagados.
      </p>
      <p>
        Mesmo com a recusa, ou antes da sua escolha, o essencial é registrado sem cookies: a visita, o toque em um
        botão de WhatsApp, qual botão e página foram usados e a campanha de origem. Esses sinais podem ser enviados
        ao Google com dados técnicos da conexão, como endereço IP, tipo de navegador e endereço da página aberta (que
        pode conter o código do anúncio em que você clicou).
      </p>
      <p>Você pode mudar de ideia em “Preferências de cookies”, no rodapé da página.</p>

      <h2>O que fica no seu navegador</h2>
      <p>
        O site guarda a sua escolha sobre cookies e, até você fechar a aba, o endereço do anúncio ou link que trouxe
        você até aqui (parâmetros de campanha, como utm_source). Se você recusar os cookies, o código individual do
        clique no anúncio não fica guardado. Nada disso identifica você pelo nome.
      </p>

      <h2>Por que tratamos esses dados</h2>
      <ul>
        <li>
          <strong>Medição de anúncios com cookies:</strong> com o seu consentimento (art. 7º, I, da LGPD).
        </li>
        <li>
          <strong>Registro essencial de visitas e cliques, sem cookies:</strong> por legítimo interesse em saber se o
          site e os anúncios funcionam (art. 7º, IX).
        </li>
        <li>
          <strong>Atendimento pelo WhatsApp, avaliação e venda:</strong> para os procedimentos que antecedem e
          executam a compra que você pediu (art. 7º, V).
        </li>
        <li>
          <strong>Segurança e funcionamento do site:</strong> por legítimo interesse (art. 7º, IX) e para cumprir a
          lei (art. 7º, II).
        </li>
      </ul>

      <h2>Com quem os dados são compartilhados</h2>
      <p>
        A {site.nome} não vende os seus dados. Eles podem passar por empresas que fazem o site e o atendimento
        funcionarem: o provedor de hospedagem do site, o WhatsApp (Meta) na conversa e, só quando a medição está
        ativa, Google e Meta para medir anúncios. Também podemos compartilhar dados quando a lei ou uma autoridade
        exigir.
      </p>

      <h2>Por quanto tempo</h2>
      <p>
        Mantemos os dados pelo tempo necessário para atender você, cumprir obrigações legais (como as fiscais e as do
        Código de Defesa do Consumidor) e exercer direitos. Registros técnicos de acesso ao site, como endereço IP,
        data e hora, podem ser guardados pelo prazo exigido no Marco Civil da Internet (Lei 12.965/2014).
      </p>

      <h2>Segurança</h2>
      <p>
        O site usa conexão criptografada (HTTPS) e não tem formulários que guardem dados pessoais. Ainda assim,
        nenhum sistema é totalmente imune a falhas. Se acontecer um incidente que possa trazer risco a você,
        avisaremos você e a Autoridade Nacional de Proteção de Dados (ANPD), como pede a lei.
      </p>

      <h2>Seus direitos</h2>
      <p>
        A Lei Geral de Proteção de Dados (Lei 13.709/2018) garante a você confirmar se tratamos dados seus, acessar,
        corrigir e pedir a exclusão deles, saber com quem foram compartilhados, pedir a portabilidade, além de
        retirar o consentimento a qualquer momento. Você também pode reclamar à ANPD.
      </p>
      <p>
        Para isso, fale com a loja pelo WhatsApp{" "}
        <a href={linkWhats} target="_blank" rel="noopener noreferrer">
          {site.whatsappExibicao}
        </a>
        .
      </p>

      <h2>Mudanças nesta política</h2>
      <p>
        Podemos atualizar esta política quando o site ou a lei mudarem. A data no topo mostra a última versão.
      </p>

      {!dentroDeJanela && (
        <p className="mt-10">
          <Link href="/termos-de-uso">Ler os termos de uso</Link>
        </p>
      )}
    </article>
  );
}
