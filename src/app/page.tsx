"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  CircleCheck,
  FilePenLine,
  Landmark,
  Mail,
  Menu,
  MessageCircle,
  Scale,
  ShieldCheck,
  Users,
} from "lucide-react";
import { motion } from "framer-motion";

const practiceAreas = [
  {
    icon: FilePenLine,
    title: "Direito Contratual",
    description:
      "Elaboração, análise e revisão de contratos com foco em segurança, clareza e prevenção de conflitos.",
  },
  {
    icon: Landmark,
    title: "Responsabilidade Civil",
    description:
      "Atuação estratégica em indenizações por danos materiais e morais, na defesa e na reparação de direitos.",
  },
  {
    icon: Users,
    title: "Família e Sucessões",
    description:
      "Orientação cuidadosa em divórcios, guarda, pensão, inventários e planejamento sucessório.",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main>
      <header className="site-header">
        <Link className="brand" href="/" aria-label="Igor Brito Advocacia — início">
          <span className="brand-mark">IB</span>
          <span className="brand-copy">
            <strong>IGOR BRITO</strong>
            <small>ADVOCACIA</small>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Navegação principal">
          <a href="#escritorio">O escritório</a>
          <a href="#atuacao">Atuação</a>
          <Link href="/artigos">Artigos</Link>
          <a href="#contato">Contato</a>
        </nav>

        <a className="header-cta" href="https://wa.me/5511982227149" target="_blank" rel="noreferrer">
          Fale conosco <ArrowRight size={16} />
        </a>
        <button className="mobile-menu" type="button" aria-label="Abrir menu" aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
          <Menu />
        </button>
        {menuOpen ? (
          <nav className="mobile-nav" aria-label="Navegação para celular">
            <a href="#escritorio" onClick={() => setMenuOpen(false)}>O escritório</a>
            <a href="#atuacao" onClick={() => setMenuOpen(false)}>Atuação</a>
            <Link href="/artigos">Artigos</Link>
            <a href="#contato" onClick={() => setMenuOpen(false)}>Contato</a>
          </nav>
        ) : null}
      </header>

      <section className="hero">
        <div className="hero-grain" />
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <p className="eyebrow">ADVOCACIA CIVIL ESTRATÉGICA</p>
          <h1>
            Direito com estratégia.
            <br />
            Relações com <em>confiança.</em>
          </h1>
          <p className="hero-description">
            Atuação jurídica próxima, clara e responsável para proteger seus direitos e construir soluções seguras.
          </p>
          <div className="hero-actions">
            <a className="button button-gold" href="#contato">
              Agende uma conversa <ArrowRight size={18} />
            </a>
            <a className="text-link" href="#atuacao">
              Conheça nossa atuação
            </a>
          </div>
        </motion.div>
        <div className="hero-seal" aria-hidden="true">
          <Scale size={28} />
          <span>ÉTICA</span>
          <i />
          <span>ESTRATÉGIA</span>
        </div>
        <p className="hero-note">Atendimento personalizado · São Paulo e todo o Brasil</p>
      </section>

      <section className="intro" id="escritorio">
        <div className="section-label">
          <span>01</span>
          <i />
          O ESCRITÓRIO
        </div>
        <div className="intro-copy">
          <h2>Rigor técnico com uma abordagem verdadeiramente humana.</h2>
          <p>
            O Igor Brito Advocacia oferece assessoria jurídica personalizada em Direito Civil. Cada caso é conduzido com atenção aos detalhes, comunicação transparente e estratégia compatível com os objetivos do cliente.
          </p>
          <div className="principles">
            <span><ShieldCheck /> Segurança jurídica</span>
            <span><CircleCheck /> Atendimento próximo</span>
            <span><Scale /> Soluções estratégicas</span>
          </div>
        </div>
        <aside className="intro-card">
          <span className="quote-mark">“</span>
          <blockquote>Uma advocacia sólida começa pela escuta e se fortalece com estratégia.</blockquote>
          <p>IGOR BRITO · ADVOGADO</p>
        </aside>
      </section>

      <section className="practice" id="atuacao">
        <div className="section-heading">
          <div className="section-label light">
            <span>02</span>
            <i />
            ÁREAS DE ATUAÇÃO
          </div>
          <h2>Soluções jurídicas para momentos que exigem segurança.</h2>
        </div>
        <div className="practice-grid">
          {practiceAreas.map((area, index) => {
            const Icon = area.icon;
            return (
              <motion.article
                className="practice-card"
                key={area.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ delay: index * 0.1, duration: 0.55 }}
              >
                <span className="card-number">0{index + 1}</span>
                <Icon size={30} />
                <h3>{area.title}</h3>
                <p>{area.description}</p>
                <a href="#contato" aria-label={`Conversar sobre ${area.title}`}><ArrowRight /></a>
              </motion.article>
            );
          })}
        </div>
      </section>

      <section className="contact" id="contato">
        <div className="contact-copy">
          <div className="section-label">
            <span>03</span>
            <i />
            CONTATO
          </div>
          <h2>Vamos conversar sobre o seu caso?</h2>
          <p>Conte brevemente como podemos ajudar. O primeiro contato é tratado com discrição e atenção.</p>
          <div className="direct-contact">
            <a href="https://wa.me/5511982227149" target="_blank" rel="noreferrer">
              <MessageCircle />
              <span><small>WHATSAPP</small>+55 11 98222-7149</span>
            </a>
            <a href="mailto:ivbsantos@outlook.com">
              <Mail />
              <span><small>E-MAIL</small>ivbsantos@outlook.com</span>
            </a>
          </div>
        </div>
        <form action="https://formspree.io/f/xldpdpwa" method="POST" className="contact-form">
          <label>
            Nome
            <input type="text" name="nome" placeholder="Seu nome completo" required />
          </label>
          <label>
            E-mail
            <input type="email" name="email" placeholder="seu@email.com" required />
          </label>
          <label>
            Telefone
            <input type="tel" name="telefone" placeholder="(00) 00000-0000" />
          </label>
          <label>
            Como podemos ajudar?
            <textarea name="mensagem" placeholder="Escreva uma breve mensagem" rows={4} required />
          </label>
          <button className="button button-dark" type="submit">
            Enviar mensagem <ArrowRight size={18} />
          </button>
        </form>
      </section>

      <footer className="site-footer">
        <Link className="brand footer-brand" href="/">
          <span className="brand-mark">IB</span>
          <span className="brand-copy"><strong>IGOR BRITO</strong><small>ADVOCACIA</small></span>
        </Link>
        <p>© {new Date().getFullYear()} Igor Brito Advocacia. Todos os direitos reservados.</p>
        <Link href="/artigos">Artigos</Link>
      </footer>
    </main>
  );
}
