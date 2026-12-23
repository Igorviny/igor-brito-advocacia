"use client";

import Link from "next/link";

import {
  ArrowRight,
  CircleCheck,
  FilePenLine,
  Landmark,
  Mail,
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
    href: "/direito-contratual",
    description:
      "Elaboração, análise e revisão de contratos com foco em segurança, clareza e prevenção de conflitos.",
  },
  {
    icon: Landmark,
    title: "Responsabilidade Civil",
    href: "/responsabilidade-civil",
    description:
      "Atuação estratégica em indenizações por danos materiais e morais, na defesa e na reparação de direitos.",
  },
  {
    icon: Users,
    title: "Família e Sucessões",
    href: "/familia-e-sucessoes",
    description:
      "Orientação cuidadosa em divórcios, guarda, pensão, inventários e planejamento sucessório.",
  },
];

export default function Home() {


  return (
    <main>


      <section className="hero">
        <div className="hero-grain" />
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <p className="eyebrow">IGOR BRITO · OAB/SP 496.791</p>
          <h1>Advocacia civil para<br /> decisões <em>importantes.</em></h1>
          <p className="hero-description">
            Assessoria jurídica em contratos, responsabilidade civil, família e sucessões, com atendimento em São Paulo e em todo o Brasil.
          </p>
          <div className="hero-actions">
            <a className="button button-gold" href="#contato">
              Entre em contato <ArrowRight size={18} />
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
        <p className="hero-note">Direito Civil · São Paulo</p>
      </section>

      <section className="intro" id="escritorio">
        <div className="section-label">
          <span>01</span>
          <i />
          O ESCRITÓRIO
        </div>
        <div className="intro-copy">
          <h2>Quem acompanha seu caso</h2>
          <p>
            Sou Igor Brito, advogado em São Paulo. Na primeira conversa, procuro entender o que aconteceu, quais prazos estão em curso e o que você precisa decidir. A partir daí, explico as alternativas, os riscos e os documentos necessários para cada etapa.
          </p>
          <div className="principles">
            <span><ShieldCheck /> Segurança jurídica</span>
            <span><CircleCheck /> Atendimento próximo</span>
            <span><Scale /> Soluções estratégicas</span>
          </div>
        </div>
        <aside className="intro-card">
          <p>ADVOGADO</p>
          <strong>Igor Vinícius de Brito Santos</strong>
          <p>OAB/SP 496.791</p>
        </aside>
      </section>

      <section className="practice" id="atuacao">
        <div className="section-heading">
          <div className="section-label light">
            <span>02</span>
            <i />
            ÁREAS DE ATUAÇÃO
          </div>
          <h2>Como posso ajudar?</h2>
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
                <Link href={area.href} aria-label={`Saiba mais sobre ${area.title}`}>Conheça a área <ArrowRight size={18} /></Link>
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
            <a href="mailto:igorvbrito.adv@gmail.com">
              <Mail />
              <span><small>E-MAIL</small>igorvbrito.adv@gmail.com</span>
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
          <p className="privacy-note">Informe apenas o assunto, sem incluir documentos ou dados sensíveis. A mensagem será encaminhada pelo Formspree. <Link href="/privacidade">Aviso de privacidade</Link></p>
          <button className="button button-dark" type="submit">
            Enviar mensagem <ArrowRight size={18} />
          </button>
        </form>
      </section>


    </main>
  );
}
