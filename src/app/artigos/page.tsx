import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Artigos() {
  return (
    <div className="articles-page">
      <header className="site-header articles-header">
        <Link className="brand" href="/">
          <span className="brand-mark">IB</span>
          <span className="brand-copy"><strong>IGOR BRITO</strong><small>ADVOCACIA</small></span>
        </Link>
        <nav className="desktop-nav" aria-label="Navegação principal">
          <Link href="/#escritorio">O escritório</Link>
          <Link href="/#atuacao">Atuação</Link>
          <Link href="/artigos">Artigos</Link>
          <Link href="/#contato">Contato</Link>
        </nav>
        <Link className="header-cta" href="/#contato">Fale conosco <ArrowRight size={16} /></Link>
      </header>

      <section className="articles-hero">
        <div className="section-label light"><span>ARTIGOS</span><i />CONHECIMENTO JURÍDICO</div>
        <h1>Informação clara para decisões mais seguras.</h1>
        <p>Conteúdos sobre direitos, prevenção de conflitos e caminhos jurídicos para situações do cotidiano.</p>
      </section>

      <main className="article-shell">
        <article className="article-card">
          <span className="article-tag">Direito do Consumidor</span>
          <h2>Superendividamento em 2026: direitos do consumidor e como renegociar dívidas</h2>
          <p>Entenda quem é protegido pela Lei do Superendividamento, quais dívidas podem entrar no plano e como preservar o mínimo existencial.</p>
          <Link className="button button-dark" href="/artigos/superendividamento-direitos-consumidor-2026">Ler artigo completo <ArrowRight size={17} /></Link>
        </article>

        <article className="article-card">
          <span className="article-tag">Família e Sucessões</span>
          <h2>A importância de oficializar a separação por meio do divórcio</h2>
          <p>A formalização do divórcio garante segurança patrimonial, organiza direitos e deveres e permite que cada pessoa reconstrua sua vida com clareza jurídica.</p>
        </article>
      </main>

      <footer className="site-footer">
        <Link className="brand footer-brand" href="/"><span className="brand-mark">IB</span><span className="brand-copy"><strong>IGOR BRITO</strong><small>ADVOCACIA</small></span></Link>
        <p>© 2026 Igor Brito Advocacia. Todos os direitos reservados.</p>
        <Link href="/">Início</Link>
      </footer>
    </div>
  );
}
