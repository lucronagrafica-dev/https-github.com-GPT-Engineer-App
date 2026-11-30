import { useState } from 'react';

const products = [
  { title: 'Catálogo de Produtos e Preços 2027', desc: 'Organize seu catálogo, apresente opções e precifique com mais segurança.', label: 'CATÁLOGO DIGITAL', href: 'https://lucronagrafica.com.br/', image: '/products/catalogo.webp', symbol: 'CATÁLOGO', tone: 'orange' },
  { title: 'Coleção Agendas 2027', desc: 'Arquivos digitais para produzir e vender agendas na sua gráfica.', label: 'PAPELARIA PERSONALIZADA', href: 'https://agendas.lucronagrafica.com.br/', image: '/products/agendas-2027.webp', symbol: 'AGENDA 2027', tone: 'cream' },
  { title: 'Pack de Calendários 2027', desc: 'Modelos digitais para ampliar seu portfólio e atender seus clientes.', label: 'ARQUIVOS DIGITAIS', href: 'https://calendarios.lucronagrafica.com.br/', image: '/products/calendarios-2027.webp', symbol: 'CALENDÁRIOS', tone: 'dark' }
];

function Brand() {
  return <a className="brand" href="#inicio"><img src="/logo-lucro-na-grafica.svg" alt="Lucro na Gráfica" /></a>;
}

function ProductCard({ product }) {
  return (
    <article className="catalog-card">
      <a className={'catalog-art ' + product.tone} href={product.href} target="_blank" rel="noreferrer">
        <img src={product.image} alt={product.title} onError={(event) => { event.currentTarget.style.display = 'none'; }} />
        <span className="art-label">LUCRO NA GRÁFICA</span>
        <small>{product.label}</small>
        <b>↗</b>
      </a>
      <div className="catalog-info">
        <h3>{product.title}</h3>
        <p>{product.desc}</p>
        <a href={product.href} target="_blank" rel="noreferrer" className="text-link">Conhecer produto <span>→</span></a>
      </div>
    </article>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="site" id="inicio">
      <header className="topbar">
        <Brand />
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Abrir menu">☰</button>
        <nav className={menuOpen ? 'nav-open' : ''} onClick={() => setMenuOpen(false)}>
          <a href="#inicio">Início</a><a href="#cursos">Cursos</a><a href="#arquivos">Arquivos</a><a href="#gratuitos">Gratuitos</a><a href="#conteudos">Conteúdos</a><a href="#sobre">Sobre</a>
        </nav>
      </header>
      <main>
        <section className="welcome">
          <div className="welcome-inner">
            <div className="welcome-copy">
              <span className="eyebrow"><i /> CONHECIMENTO • CRIATIVIDADE • RESULTADO</span>
              <h1>Bem-vindo à<br /><em>Lucro na Gráfica!</em></h1>
              <p>Conteúdos, materiais e ferramentas para quem deseja começar ou evoluir no mercado gráfico.</p>
              <div className="welcome-actions"><a className="primary-btn" href="#arquivos">Explorar arquivos <b>↗</b></a><a className="secondary-link" href="#sobre">Conheça o projeto</a></div>
            </div>
            <div className="welcome-visual">
              <div className="visual-ring" />
              <div className="visual-card visual-back">CRIAR<br />PRODUZIR<br />LUCRAR</div>
              <div className="visual-card visual-front"><span>SEU PRÓXIMO PASSO</span><strong>IDEIAS que<br /><em>viram negócio.</em></strong><small>LUCRO NA GRÁFICA</small></div>
              <div className="visual-stamp">+<br />LUCRO</div>
            </div>
          </div>
        </section>
        <section className="intro-strip"><div><b>01</b><span>Aprenda na prática</span></div><div><b>02</b><span>Tenha materiais prontos</span></div><div><b>03</b><span>Faça sua gráfica evoluir</span></div></section>
        <section className="section-block files-section" id="arquivos">
          <div className="section-heading"><div><span className="eyebrow">LOJA • PRODUTOS DIGITAIS</span><h2>Arquivos para sua gráfica<span>.</span></h2><p>Materiais digitais para facilitar sua produção e ampliar suas oportunidades.</p></div><span className="section-number">01 / ARQUIVOS</span></div>
          <div className="catalog-grid">{products.map(product => <ProductCard key={product.title} product={product} />)}</div>
        </section>
        <section className="free-section" id="gratuitos"><div className="free-icon">✳</div><div><span className="eyebrow">CONTEÚDO PARA VOCÊ</span><h2>Aprenda, teste e<br /><em>coloque em prática.</em></h2><p>Estamos preparando uma área de materiais gratuitos, dicas e conteúdos para ajudar você no dia a dia da gráfica.</p></div><div className="coming-label">NOVIDADES<br /><b>EM BREVE</b></div></section>
        <section className="section-block course-section" id="cursos">
          <div className="section-heading"><div><span className="eyebrow">FORMAÇÃO E CONHECIMENTO</span><h2>Aprenda para ir mais longe<span>.</span></h2><p>Treinamentos práticos pensados para quem trabalha com impressão, papelaria e brindes.</p></div><span className="section-number">02 / CURSOS</span></div>
          <div className="course-feature"><div className="course-symbol">COREL <b>→</b> LUCRO</div><div><span className="eyebrow">NOVO TREINAMENTO • EM DESENVOLVIMENTO</span><h3>Do Corel ao Lucro</h3><p>Aprenda a criar artes, preparar arquivos e dar os primeiros passos no universo profissional do CorelDRAW.</p></div><span className="course-status">EM BREVE</span></div>
        </section>
        <section className="section-block content-section" id="conteudos">
          <div className="section-heading"><div><span className="eyebrow">CONHECIMENTO PARA O DIA A DIA</span><h2>Conteúdo que ajuda sua gráfica a crescer<span>.</span></h2><p>Dicas práticas para produzir melhor, vender mais e tomar decisões com segurança.</p></div><span className="section-number">03 / CONTEÚDOS</span></div>
          <div className="content-grid">
            <a className="content-card" href="https://www.instagram.com/lucronagrafica/" target="_blank" rel="noreferrer"><span className="content-index">01 — NEGÓCIO</span><strong>Comece e desenvolva sua gráfica</strong><p>Ideias, orientações e caminhos para quem quer entrar no mercado gráfico.</p><span className="content-cta">Ver conteúdos ↗</span></a>
            <a className="content-card" href="https://www.instagram.com/lucronagrafica/" target="_blank" rel="noreferrer"><span className="content-index">02 — PRODUÇÃO</span><strong>Materiais, máquinas e processos</strong><p>Conheça produtos, equipamentos e técnicas para melhorar sua produção.</p><span className="content-cta">Ver conteúdos ↗</span></a>
            <a className="content-card" href="https://youtube.com/@lucronagrafica" target="_blank" rel="noreferrer"><span className="content-index">03 — APRENDIZADO</span><strong>Aprenda na prática</strong><p>Tutoriais e demonstrações para desenvolver suas habilidades no mercado gráfico.</p><span className="content-cta">Assistir no YouTube ↗</span></a>
          </div>
        </section>
        <section className="about-section" id="sobre"><div className="about-mark"><Brand /><span>DESDE A IDEIA ATÉ A PRODUÇÃO</span></div><div className="about-copy"><span className="eyebrow">SOBRE A LUCRO NA GRÁFICA</span><h2>Mais conhecimento.<br /><em>Mais possibilidades.</em></h2><p>A Lucro na Gráfica nasceu para compartilhar conhecimento e recursos com quem deseja empreender no mercado gráfico e com quem já vive a rotina de uma gráfica rápida.</p><p>Aqui você encontra materiais digitais, orientações e novidades para transformar criatividade em oportunidades de negócio.</p><a className="text-link" href="https://www.instagram.com/lucronagrafica/" target="_blank" rel="noreferrer">Acompanhe nosso trabalho <span>↗</span></a></div></section>
      </main>
      <footer><div className="footer-main"><Brand /><p>Conhecimento e recursos para fazer sua gráfica evoluir.</p><small>© 2026 LUCRO NA GRÁFICA</small></div><div className="footer-bottom"><span>ACOMPANHE NAS REDES</span><div><a href="https://www.instagram.com/lucronagrafica/" target="_blank" rel="noreferrer">Instagram ↗</a><a href="https://www.tiktok.com/@lucronagrafica" target="_blank" rel="noreferrer">TikTok ↗</a><a href="https://youtube.com/@lucronagrafica" target="_blank" rel="noreferrer">YouTube ↗</a></div></div></footer>
    </div>
  );
}
