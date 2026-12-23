"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowRight, Menu } from "lucide-react";

export default function Navigation() {
  const path = usePathname();
  return <Header key={path} home={path === "/"} />;
}

function Header({home}: {home:boolean}) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (<header className={home ? "site-header" : "site-header articles-header"}>
        <Link className="brand" href="/" aria-label="Igor Brito Advocacia — início">
          <span className="brand-mark">IB</span>
          <span className="brand-copy">
            <strong>IGOR BRITO</strong>
            <small>ADVOCACIA</small>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Navegação principal">
          <a href="/#escritorio">O escritório</a>
          <a href="/#atuacao">Atuação</a>
          <Link href="/artigos">Artigos</Link>
          <a href="/#contato">Contato</a>
        </nav>

        <a className="header-cta" href="https://wa.me/5511982227149" target="_blank" rel="noreferrer">
          Fale conosco <ArrowRight size={16} />
        </a>
        <button className="mobile-menu" type="button" aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
          <Menu />
        </button>
        {menuOpen ? (
          <nav className="mobile-nav" aria-label="Navegação para celular">
            <a href="/#escritorio" onClick={() => setMenuOpen(false)}>O escritório</a>
            <a href="/#atuacao" onClick={() => setMenuOpen(false)}>Atuação</a>
            <Link href="/artigos" onClick={() => setMenuOpen(false)}>Artigos</Link>
            <a href="/#contato" onClick={() => setMenuOpen(false)}>Contato</a>
          </nav>
        ) : null}
      </header>);
}

export function Footer() {
  return (<footer className="site-footer">
        <Link className="brand footer-brand" href="/">
          <span className="brand-mark">IB</span>
          <span className="brand-copy"><strong>IGOR BRITO</strong><small>ADVOCACIA</small></span>
        </Link>
        <p>© {new Date().getFullYear()} Igor Vinícius de Brito Santos<br />Advogado · OAB/SP 496.791</p>
        <Link href="/privacidade">Privacidade</Link>
        <Link href="/artigos">Artigos</Link>
      </footer>);
}
