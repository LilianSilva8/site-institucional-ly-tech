import type { Metadata } from "next"
import { LegalPageLayout, LegalSection } from "@/components/legal-page-layout"

export const metadata: Metadata = {
  title: "Política de Privacidade | Ly Tech",
  description:
    "Saiba como a Ly Tech Solutions coleta, utiliza e protege seus dados pessoais em conformidade com a LGPD.",
}

export default function PoliticaDePrivacidadePage() {
  return (
    <LegalPageLayout title="Política de Privacidade" lastUpdated="29 de julho de 2026">
      <p className="text-muted-foreground leading-relaxed text-pretty">
        A Ly Tech Solutions (&ldquo;Ly Tech&rdquo;, &ldquo;nós&rdquo;) valoriza a privacidade e a
        proteção dos dados pessoais de seus visitantes e clientes. Esta Política de Privacidade
        explica como coletamos, utilizamos, armazenamos e protegemos as informações fornecidas
        através do nosso site, em conformidade com a Lei nº 13.709/2018 (Lei Geral de Proteção de
        Dados Pessoais &ndash; LGPD).
      </p>

      <LegalSection heading="1. Quem é o Controlador dos Dados">
        <p>
          O controlador responsável pelo tratamento dos seus dados pessoais é a Ly Tech Solutions.
          Para qualquer questão relacionada a esta política ou ao tratamento dos seus dados, entre
          em contato pelo e-mail{" "}
          <a
            href="mailto:solutionslytech@gmail.com"
            className="text-primary hover:underline font-medium"
          >
            solutionslytech@gmail.com
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection heading="2. Dados que Coletamos">
        <p>
          Coletamos apenas os dados pessoais que você nos fornece voluntariamente ao preencher o
          formulário de contato disponível em nosso site. São eles:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong className="text-foreground">Nome</strong> &ndash; para identificá-lo e
            personalizar nosso atendimento;
          </li>
          <li>
            <strong className="text-foreground">E-mail</strong> &ndash; para respondermos à sua
            solicitação e mantermos contato;
          </li>
          <li>
            <strong className="text-foreground">Telefone</strong> &ndash; para contato direto,
            inclusive via WhatsApp;
          </li>
          <li>
            <strong className="text-foreground">Mensagem</strong> &ndash; para compreendermos a
            natureza da sua solicitação.
          </li>
        </ul>
        <p>
          Não coletamos dados sensíveis nem realizamos coleta automática de informações que
          identifiquem você sem o seu consentimento.
        </p>
      </LegalSection>

      <LegalSection heading="3. Finalidade e Base Legal do Tratamento">
        <p>
          Os dados coletados são utilizados exclusivamente para as seguintes finalidades, com base
          no seu consentimento e no legítimo interesse de responder às suas solicitações (art. 7º,
          I e IX, da LGPD):
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>Responder a dúvidas, solicitações de orçamento e mensagens enviadas;</li>
          <li>Estabelecer e manter contato comercial;</li>
          <li>Elaborar propostas de serviços de desenvolvimento web;</li>
          <li>Melhorar nossos serviços e a experiência de atendimento.</li>
        </ul>
      </LegalSection>

      <LegalSection heading="4. Compartilhamento de Dados">
        <p>
          A Ly Tech não vende, aluga ou comercializa seus dados pessoais. Seus dados poderão ser
          compartilhados apenas quando estritamente necessário com prestadores de serviços que nos
          apoiam na operação do site e no atendimento (como serviços de e-mail e mensageria),
          sempre observando as obrigações de segurança e confidencialidade, ou quando exigido por
          obrigação legal ou ordem de autoridade competente.
        </p>
      </LegalSection>

      <LegalSection heading="5. Armazenamento e Segurança">
        <p>
          Adotamos medidas técnicas e organizacionais adequadas para proteger seus dados pessoais
          contra acessos não autorizados, perda, alteração ou divulgação indevida. Os dados são
          mantidos apenas pelo tempo necessário para cumprir as finalidades descritas nesta
          política ou para atender a obrigações legais.
        </p>
      </LegalSection>

      <LegalSection heading="6. Seus Direitos como Titular">
        <p>Nos termos da LGPD, você tem o direito de, a qualquer momento:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>Confirmar a existência de tratamento dos seus dados;</li>
          <li>Acessar os dados que possuímos sobre você;</li>
          <li>Corrigir dados incompletos, inexatos ou desatualizados;</li>
          <li>
            Solicitar a anonimização, bloqueio ou eliminação de dados desnecessários ou tratados em
            desconformidade com a lei;
          </li>
          <li>Revogar o consentimento e solicitar a exclusão dos seus dados.</li>
        </ul>
        <p>
          Para exercer qualquer um desses direitos, basta enviar uma solicitação para{" "}
          <a
            href="mailto:solutionslytech@gmail.com"
            className="text-primary hover:underline font-medium"
          >
            solutionslytech@gmail.com
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection heading="7. Cookies">
        <p>
          Nosso site pode utilizar cookies estritamente necessários ao seu funcionamento. Você pode
          configurar seu navegador para bloquear ou alertar sobre esses cookies, ciente de que
          algumas partes do site poderão não funcionar corretamente.
        </p>
      </LegalSection>

      <LegalSection heading="8. Alterações nesta Política">
        <p>
          Esta Política de Privacidade poderá ser atualizada periodicamente. Sempre que houver
          alterações relevantes, a data de &ldquo;última atualização&rdquo; no topo desta página
          será revisada. Recomendamos a consulta regular a este documento.
        </p>
      </LegalSection>

      <LegalSection heading="9. Contato">
        <p>
          Em caso de dúvidas sobre esta política ou sobre o tratamento dos seus dados pessoais,
          entre em contato pelo e-mail{" "}
          <a
            href="mailto:solutionslytech@gmail.com"
            className="text-primary hover:underline font-medium"
          >
            solutionslytech@gmail.com
          </a>
          .
        </p>
      </LegalSection>
    </LegalPageLayout>
  )
}
