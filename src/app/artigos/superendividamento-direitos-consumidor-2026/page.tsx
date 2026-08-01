import type { Metadata } from "next";
import Link from "next/link";
import { Home as HomeIcon } from "lucide-react";

const title = "Superendividamento em 2026: direitos do consumidor e como renegociar dívidas";
const description = "Entenda quem pode usar a Lei do Superendividamento, quais dívidas entram, como funciona a repactuação e como preservar o mínimo existencial.";

export const metadata: Metadata = { title, description };

const faq = [
  ["O que caracteriza o superendividamento?", "É a impossibilidade manifesta de a pessoa natural, agindo de boa-fé, pagar suas dívidas de consumo vencidas e futuras sem comprometer o mínimo necessário à vida digna."],
  ["Quais dívidas podem entrar na repactuação?", "Em regra, entram empréstimos pessoais, cartão de crédito, cheque especial, compras parceladas e serviços continuados. A origem e as garantias de cada contrato precisam ser analisadas."],
  ["Financiamento de imóvel e crédito rural entram no plano?", "Não. O artigo 104-A do Código de Defesa do Consumidor exclui dívidas com garantia real, financiamentos imobiliários e crédito rural, além de contratos fraudulentos ou assumidos sem intenção de pagar."],
  ["O plano de pagamento pode durar quanto tempo?", "Na fase consensual, a proposta pode prever prazo máximo de cinco anos, preservando o mínimo existencial e as garantias originalmente pactuadas."],
  ["É preciso estar negativado?", "Não necessariamente. A lei alcança dívidas vencidas e também vincendas quando o conjunto já torna impossível pagar sem comprometer despesas essenciais."],
];

export default function Article() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      <nav className="sticky top-0 w-full z-50 shadow-md bg-gray-900 px-6 py-4 flex space-x-8 items-center">
        <Link href="/" className="flex items-center space-x-2 px-3 py-1 rounded-lg text-gray-300 hover:text-yellow-400 transition"><HomeIcon className="w-5 h-5" /><span>Home</span></Link>
        <Link href="/artigos" className="px-3 py-1 rounded-lg text-yellow-400 font-semibold shadow-md">Artigos</Link>
      </nav>

      <header className="bg-gradient-to-br from-gray-900 via-gray-800 to-yellow-700 text-white px-6 py-16">
        <div className="max-w-5xl mx-auto">
          <p className="text-yellow-400 text-sm font-semibold uppercase tracking-widest mb-5">Direito do Consumidor</p>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">{title}</h1>
          <p className="text-xl text-gray-200 max-w-3xl">Quando empréstimos, cartão e contas parceladas impedem o pagamento de moradia, alimentação, saúde e outras despesas essenciais, a Lei do Superendividamento pode permitir um tratamento global das dívidas.</p>
          <p className="text-sm text-gray-300 mt-8">Atualizado em 1º de agosto de 2026 · 9 min de leitura</p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-14">
        <article className="bg-white rounded-2xl shadow-md p-7 md:p-12 text-gray-700 leading-relaxed text-lg">
          <p className="mb-5">A Lei nº 14.181/2021 incorporou ao Código de Defesa do Consumidor regras de prevenção e tratamento do superendividamento. O regime é destinado à pessoa física de boa-fé que perdeu a capacidade de pagar o conjunto de suas dívidas de consumo sem sacrificar o mínimo necessário para viver.</p>
          <p className="mb-5">O procedimento não é uma “falência da pessoa física” e não extingue dívidas automaticamente. Seu objetivo é organizar credores e contratos em uma negociação global, com um plano possível e compatível com a dignidade do consumidor.</p>

          <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-5">O que é superendividamento segundo o CDC?</h2>
          <p className="mb-5">O artigo 54-A do CDC define superendividamento como a impossibilidade manifesta de o consumidor pessoa natural, de boa-fé, pagar a totalidade de suas dívidas de consumo, exigíveis e vincendas, sem comprometer seu mínimo existencial.</p>
          <p className="mb-5">Não basta ter muitas parcelas ou estar com o nome negativado. É preciso considerar renda familiar, despesas essenciais, dependentes, condições de saúde, contratos, juros e vencimentos. Uma dívida ainda não atrasada também pode integrar o diagnóstico quando o desequilíbrio já é evidente.</p>
          <aside className="my-8 border-l-4 border-yellow-400 bg-yellow-50 p-6"><strong>Ponto técnico:</strong> a proteção é destinada à pessoa natural de boa-fé. Dívidas assumidas mediante fraude, com intenção deliberada de não pagar ou ligadas a produtos e serviços de luxo de alto valor não recebem o mesmo tratamento.</aside>

          <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-5">Quais direitos são protegidos?</h2>
          <ul className="list-disc pl-6 space-y-3 mb-6">
            <li>Informações claras sobre custo efetivo total, juros, encargos, prazo e consequências do atraso.</li>
            <li>Proteção contra assédio ou pressão para contratar crédito, especialmente em situações de vulnerabilidade.</li>
            <li>Preservação do mínimo existencial durante a revisão e a repactuação.</li>
            <li>Apresentação de proposta global aos credores, em vez de negociações isoladas.</li>
            <li>Possibilidade de revisão e integração dos contratos na fase judicial quando a conciliação não resolver todas as dívidas.</li>
          </ul>

          <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-5">Quais dívidas entram — e quais ficam de fora?</h2>
          <p className="mb-5">Podem integrar o tratamento compromissos decorrentes de relação de consumo, como cartão de crédito, cheque especial, empréstimos pessoais, crédito consignado, compras a prazo e serviços continuados. A natureza de cada contrato deve ser verificada individualmente.</p>
          <p className="mb-5">O artigo 104-A exclui dívidas com garantia real, financiamentos imobiliários e crédito rural. Também ficam fora contratos celebrados fraudulentamente ou com propósito de não pagar. Tributos, pensão alimentícia e obrigações que não decorrem de consumo seguem outros regimes.</p>

          <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-5">Como funciona a repactuação?</h2>
          <h3 className="text-xl font-semibold text-gray-900 mt-7 mb-2">1. Diagnóstico financeiro e jurídico</h3><p className="mb-5">O consumidor organiza renda, despesas indispensáveis, credores, saldos, taxas e contratos. Essa fotografia permite estimar quanto pode ser destinado mensalmente ao plano sem inviabilizar a subsistência familiar.</p>
          <h3 className="text-xl font-semibold text-gray-900 mt-7 mb-2">2. Fase conciliatória</h3><p className="mb-5">A negociação pode começar em órgãos de defesa do consumidor, Procons e núcleos ligados aos CEJUSCs, conforme a estrutura local, ou por pedido ao Judiciário. Os credores abrangidos são chamados e o consumidor apresenta proposta com prazo máximo de cinco anos.</p>
          <h3 className="text-xl font-semibold text-gray-900 mt-7 mb-2">3. Acordo e homologação</h3><p className="mb-5">Se houver consenso, o plano registra valores, prazos e demais condições pactuadas, inclusive os efeitos sobre ações em curso e cadastros de inadimplência.</p>
          <h3 className="text-xl font-semibold text-gray-900 mt-7 mb-2">4. Fase judicial para dívidas remanescentes</h3><p className="mb-5">Se a conciliação não alcançar todos os credores, o consumidor pode pedir a fase prevista no artigo 104-B, voltada à revisão, integração dos contratos e elaboração de plano judicial para as dívidas restantes.</p>

          <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-5">Quais documentos ajudam?</h2>
          <ul className="list-disc pl-6 space-y-3 mb-6"><li>Documentos pessoais e comprovante de residência.</li><li>Comprovantes de renda do núcleo familiar.</li><li>Planilha e comprovantes de despesas essenciais.</li><li>Contratos, faturas, extratos e demonstrativos das dívidas.</li><li>Informações sobre cobranças, negativações e processos existentes.</li></ul>

          <section className="mt-12 rounded-2xl bg-gradient-to-br from-gray-900 via-gray-800 to-yellow-700 p-8 text-white">
            <h2 className="text-3xl font-bold mb-4">As dívidas comprometem suas despesas essenciais?</h2>
            <p className="text-gray-200 mb-6">Uma análise individual pode identificar quais contratos entram na Lei do Superendividamento e qual caminho é compatível com sua renda.</p>
            <a className="inline-flex rounded-2xl bg-gradient-to-r from-yellow-500 to-yellow-400 px-6 py-4 font-semibold text-gray-900 shadow-md hover:shadow-xl transition" href="https://wa.me/5511982227149?text=Ol%C3%A1%2C%20gostaria%20de%20orienta%C3%A7%C3%A3o%20sobre%20superendividamento." target="_blank" rel="noopener noreferrer">Conversar pelo WhatsApp</a>
          </section>

          <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-5">Perguntas frequentes</h2>
          <div className="divide-y divide-gray-200 border-y border-gray-200">{faq.map(([question, answer]) => <details className="py-5" key={question}><summary className="cursor-pointer font-semibold text-gray-900">{question}</summary><p className="pt-3 mb-0">{answer}</p></details>)}</div>

          <section className="mt-12 border-t border-gray-200 pt-8 text-sm"><h2 className="text-xl font-bold text-gray-900 mb-4">Fontes oficiais</h2><ul className="space-y-2"><li><a className="text-blue-700 underline" href="https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14181.htm" target="_blank" rel="noopener noreferrer">Lei nº 14.181/2021 — Presidência da República</a></li><li><a className="text-blue-700 underline" href="https://atos.cnj.jus.br/atos/detalhar/4299" target="_blank" rel="noopener noreferrer">Recomendação CNJ nº 125/2021</a></li><li><a className="text-blue-700 underline" href="https://www.stj.jus.br/sites/portalp/Paginas/Comunicacao/Noticias/2025/23062025-Falta-de-contraproposta-em-audiencia-de-conciliacao-nao-gera-sancoes-ao-credor--decide-Quarta-Turma.aspx" target="_blank" rel="noopener noreferrer">STJ: falta de contraproposta não gera sanções ao credor</a></li></ul><p className="mt-5 text-gray-500">Conteúdo informativo, atualizado em 1º de agosto de 2026. Não substitui consulta jurídica individual.</p></section>
        </article>
      </main>
      <footer className="py-6 bg-gray-900 text-gray-300 text-center"><p>© 2026 Igor Brito Advocacia. Todos os direitos reservados.</p></footer>
    </div>
  );
}
