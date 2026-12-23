import Link from "next/link";
import { notFound } from "next/navigation";

const pages: Record<string, {title: string; description: string; sections: string[][]; category: string}> = {
  "direito-contratual": {
    "title": "Direito Contratual",
    "description": "Antes de assinar, renovar ou encerrar um contrato, vale entender o que cada parte assume e quanto pode custar sair do acordo.",
    "sections": [
      [
        "Antes da assinatura",
        "Na revisão de um contrato de prestação de serviços, por exemplo, verifico como o trabalho será entregue, quem aprova cada etapa e quando o pagamento vence. Termos vagos podem gerar cobranças por tarefas que uma das partes entendia já estarem incluídas."
      ],
      [
        "Quando o acordo não é cumprido",
        "Se a entrega atrasou ou veio incompleta, o primeiro passo é comparar a proposta, o contrato e as mensagens trocadas. A partir daí, avaliamos as alternativas de negociação, a conveniência de uma notificação e os riscos de uma disputa."
      ],
      [
        "O que separar para a conversa",
        "Tenha à mão a versão assinada, os aditivos e uma lista das obrigações que ficaram pendentes. Se o contrato ainda estiver em negociação, destaque as cláusulas sobre as quais você tem dúvidas."
      ]
    ],
    "category": "Contratos"
  },
  "responsabilidade-civil": {
    "title": "Responsabilidade Civil",
    "description": "Análise de danos materiais e morais, tanto para quem sofreu um prejuízo quanto para quem recebeu uma cobrança de indenização.",
    "sections": [
      [
        "Como reconstruir o ocorrido",
        "Imagine que uma obra no imóvel vizinho tenha coincidido com o aparecimento de uma infiltração. Fotografias datadas ajudam a mostrar a evolução do problema. Um relatório técnico pode ser necessário para explicar a origem do dano."
      ],
      [
        "Como dimensionar o prejuízo",
        "Organize os gastos já realizados separadamente dos reparos ainda orçados. Verifico a relação entre os fatos, as despesas e as pessoas envolvidas para identificar o que precisa de esclarecimento."
      ],
      [
        "Se você recebeu uma notificação",
        "Guarde a comunicação, anote a data de recebimento e identifique o prazo informado. Na conversa inicial, examinamos a versão apresentada e os documentos disponíveis para sua resposta."
      ]
    ],
    "category": "Responsabilidade civil"
  },
  "familia-e-sucessoes": {
    "title": "Família e Sucessões",
    "description": "Orientação em divórcio, guarda, convivência, alimentos, inventário e planejamento sucessório.",
    "sections": [
      [
        "Na separação",
        "Organizamos os pontos que exigem uma decisão imediata, como a rotina dos filhos e as despesas da casa. Em seguida, identificamos quais questões patrimoniais já têm consenso e quais dependem de documentos ou avaliações."
      ],
      [
        "No inventário",
        "O levantamento inicial reúne informações sobre os familiares, os bens, as dívidas e a existência de testamento. Essa visão ajuda a identificar pendências antes de definir como conduzir o inventário."
      ],
      [
        "Para a primeira conversa",
        "Anote o que já foi combinado, o que continua em discussão e as datas importantes. Se houver processo em andamento, informe se existe audiência ou prazo próximo."
      ]
    ],
    "category": "Família e sucessões"
  },
  "divorcio-e-partilha": {
    "title": "É preciso dividir os bens antes do divórcio?",
    "description": "Não. O artigo 1.581 do Código Civil permite que o divórcio seja concedido antes da partilha. Essa distinção é útil quando o casal já decidiu se divorciar e ainda discute o patrimônio.",
    "sections": [
      [
        "O que muda ao formalizar a separação",
        "Deixar de viver junto pode ter efeitos jurídicos, mas a separação de fato, por si só, não dissolve o casamento. O divórcio encerra esse vínculo. Depois de formalizá-lo, é importante conferir a averbação no registro de casamento."
      ],
      [
        "Um imóvel financiado pode exigir mais tempo",
        "Pense em um casal que concorda com o divórcio, mas ainda precisa apurar o saldo do financiamento e decidir se vende o imóvel. A discussão sobre o patrimônio pode continuar depois do divórcio. Até a partilha, convém documentar quem usará o imóvel e como serão pagas as prestações, o condomínio e as demais despesas."
      ],
      [
        "O que fica pendente",
        "Adiar a partilha não define a fração que cabe a cada pessoa. O regime de bens, as datas de aquisição e a origem dos recursos podem influenciar a análise. Se houver filhos, as questões de guarda, convivência e alimentos também merecem atenção própria."
      ],
      [
        "Como se preparar",
        "Reúna a certidão de casamento, eventual pacto antenupcial, contratos, matrículas e comprovantes de pagamento. Faça uma relação dos bens e dívidas e marque os pontos de acordo e de divergência. Isso ajuda a delimitar o que pode ser resolvido desde já."
      ]
    ],
    "category": "Artigos · Família e sucessões"
  },
  "privacidade": {
    "title": "Aviso de privacidade",
    "description": "Veja quais informações chegam ao escritório quando você entra em contato e como solicitar esclarecimentos sobre seu uso.",
    "sections": [
      [
        "Quem recebe os dados",
        "Igor Vinícius de Brito Santos, OAB/SP 496.791, é o responsável pelo atendimento. O formulário solicita nome, e-mail e mensagem. O telefone é opcional. Essas informações permitem responder à solicitação e avaliar os próximos passos do atendimento."
      ],
      [
        "Canais e prestadores",
        "A Vercel hospeda o site e pode processar registros técnicos de acesso, como endereço IP. O Formspree recebe os campos enviados pelo formulário e encaminha a mensagem ao escritório. Ao escolher WhatsApp ou e-mail, você utiliza também os serviços do respectivo provedor."
      ],
      [
        "Cuidados no primeiro contato",
        "Informe apenas o assunto e como prefere receber o retorno. Aguarde orientação antes de enviar documentos, dados de saúde, informações financeiras ou dados de terceiros."
      ],
      [
        "Conservação e solicitações",
        "O período de conservação depende da finalidade do atendimento, de eventual contratação e da necessidade de cumprir obrigações legais ou exercer direitos. Para pedir acesso, correção ou exclusão dos seus dados, use o e-mail indicado abaixo. A análise do pedido pode exigir confirmação de identidade."
      ]
    ],
    "category": "Contato"
  }
};
type Props = {params: Promise<{slug: string}>};
export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(pages).map(slug => ({slug}));
}
export async function generateMetadata({params}: Props) {
  const {slug} = await params;
  if (!Object.hasOwn(pages, slug)) notFound();
  const {title, description} = pages[slug];
  return {title, description, alternates: {canonical: "/" + slug}, openGraph: {title, description, type: slug === "divorcio-e-partilha" ? "article" : "website", images: ["/hero-office.png"]}};
}
export default async function Page({params}: Props) {
  const {slug} = await params;
  if (!Object.hasOwn(pages,slug)) notFound();
  const page = pages[slug];
  return <main>
    <header className="articles-hero">
      <div className="section-label light"><Link href={slug === "divorcio-e-partilha" ? "/artigos" : "/"}>← {slug === "divorcio-e-partilha" ? "Artigos" : "Início"}</Link><i />{page.category}</div>
      <h1>{page.title}</h1>
      <p>{page.description}</p>
      {slug === "divorcio-e-partilha" && <p className="article-date">Igor Brito · 23 de dezembro de 2026</p>}
    </header>
    <div className="legal-article"><article>
      {page.sections.map(([heading, text]) => <section key={heading}><h2>{heading}</h2><p>{text}</p></section>)}
      {slug === "divorcio-e-partilha" && <p>Referência: <a href="https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm">Código Civil, arts. 1.571, 1.581 e 1.582</a>. Texto informativo. Cada caso exige análise individual.</p>}
      {slug === "familia-e-sucessoes" && <p><Link href="/divorcio-e-partilha">Leia também: é preciso dividir os bens antes do divórcio?</Link></p>}
      {slug === "privacidade" ? <p><a href="mailto:igorvbrito.adv@gmail.com">igorvbrito.adv@gmail.com</a></p> : <Link className="button button-dark" href="/#contato">Entrar em contato →</Link>}
    </article></div>
  </main>;
}
