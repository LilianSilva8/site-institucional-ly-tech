import type { Metadata } from "next"
import { LegalPageLayout, LegalSection } from "@/components/legal-page-layout"

export const metadata: Metadata = {
  title: "Termos de Uso | Ly Tech",
  description:
    "Conheça os termos e condições de uso do site da Ly Tech Solutions e do formulário de contato.",
}

export default function TermosDeUsoPage() {
  return (
    <LegalPageLayout title="Termos de Uso" lastUpdated="29 de julho de 2026">
      <p className="text-muted-foreground leading-relaxed text-pretty">
        Estes Termos de Uso regem o acesso e a utilização do site da Ly Tech Solutions
        (&ldquo;Ly Tech&rdquo;, &ldquo;nós&rdquo;). Ao navegar ou utilizar nosso site, você declara
        que leu, compreendeu e concorda com as condições descritas abaixo. Caso não concorde, por
        favor, não utilize o site.
      </p>

      <LegalSection heading="1. Objeto">
        <p>
          A Ly Tech é uma empresa especializada no desenvolvimento de soluções digitais, incluindo
          sites institucionais, e-commerce, landing pages, automações e sistemas personalizados.
          Este site tem caráter informativo e institucional, apresentando nossos serviços e
          disponibilizando um canal de contato.
        </p>
      </LegalSection>

      <LegalSection heading="2. Uso do Site">
        <p>Ao utilizar este site, você se compromete a:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>Fornecer informações verdadeiras, precisas e atualizadas no formulário de contato;</li>
          <li>Não utilizar o site para fins ilícitos, fraudulentos ou que violem estes termos;</li>
          <li>
            Não tentar acessar áreas restritas, comprometer a segurança ou o funcionamento do site;
          </li>
          <li>Respeitar os direitos de propriedade intelectual da Ly Tech e de terceiros.</li>
        </ul>
      </LegalSection>

      <LegalSection heading="3. Formulário de Contato">
        <p>
          O formulário de contato destina-se exclusivamente à comunicação com a Ly Tech para
          solicitação de informações, orçamentos e serviços. Os dados fornecidos serão tratados de
          acordo com a nossa{" "}
          <a href="/politica-de-privacidade" className="text-primary hover:underline font-medium">
            Política de Privacidade
          </a>
          , em conformidade com a LGPD. É de responsabilidade do usuário a veracidade das
          informações enviadas.
        </p>
      </LegalSection>

      <LegalSection heading="4. Propriedade Intelectual">
        <p>
          Todo o conteúdo deste site &ndash; incluindo textos, marcas, logotipos, imagens, layout e
          código &ndash; é de propriedade da Ly Tech ou de seus licenciadores e está protegido pela
          legislação de propriedade intelectual. É proibida a reprodução, distribuição ou
          modificação sem autorização prévia e por escrito.
        </p>
      </LegalSection>

      <LegalSection heading="5. Limitação de Responsabilidade">
        <p>
          A Ly Tech empenha-se para manter as informações do site corretas e atualizadas, mas não
          garante que estejam livres de erros ou permanentemente disponíveis. O site pode conter
          links para páginas de terceiros, sobre os quais não temos controle e pela quais não nos
          responsabilizamos. O uso do site é feito por sua conta e risco.
        </p>
      </LegalSection>

      <LegalSection heading="6. Serviços Contratados">
        <p>
          Eventuais serviços de desenvolvimento contratados junto à Ly Tech serão regidos por
          propostas comerciais e contratos específicos, que prevalecerão sobre estes Termos de Uso
          no que se refere à prestação desses serviços.
        </p>
      </LegalSection>

      <LegalSection heading="7. Alterações dos Termos">
        <p>
          A Ly Tech poderá alterar estes Termos de Uso a qualquer momento, publicando a versão
          atualizada nesta página. Recomendamos a consulta periódica. O uso continuado do site após
          alterações representa a concordância com os novos termos.
        </p>
      </LegalSection>

      <LegalSection heading="8. Legislação e Foro">
        <p>
          Estes Termos de Uso são regidos pelas leis da República Federativa do Brasil. Fica eleito
          o foro da comarca do domicílio da Ly Tech para dirimir quaisquer controvérsias
          decorrentes destes termos, com renúncia a qualquer outro, por mais privilegiado que seja.
        </p>
      </LegalSection>

      <LegalSection heading="9. Contato">
        <p>
          Em caso de dúvidas sobre estes Termos de Uso, entre em contato pelo e-mail{" "}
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
