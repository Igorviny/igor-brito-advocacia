import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata = { title: "Artigos de Direito Civil", description: "Leituras sobre dívidas de consumo, divórcio e partilha de bens.", alternates: { canonical: "/artigos" } };

export default function Artigos() {
  return (
    <div className="articles-page">
      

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
          <h2>É preciso dividir os bens antes do divórcio?</h2>
          <p>Entenda o que muda com a formalização do divórcio e quais questões podem ficar para a partilha, inclusive quando há imóvel financiado.</p>
          <Link className="button button-dark" href="/divorcio-e-partilha">Ler artigo completo <ArrowRight size={17} /></Link>
        </article>
      </main>

      
    </div>
  );
}
