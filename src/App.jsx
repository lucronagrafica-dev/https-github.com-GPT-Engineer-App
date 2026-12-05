import { useState } from 'react';

const products = [
  { title: 'Catálogo de Produtos e Preços', category: 'GESTÃO E PRECIFICAÇÃO', description: 'Tenha referências para montar seu portfólio e apresentar produtos aos seus clientes.', image: '/products/catalogo.webp', url: 'https://lucronagrafica.com.br/' },
  { title: 'Coleção de Agendas 2027', category: 'PAPELARIA PERSONALIZADA', description: 'Arquivos digitais para produzir, personalizar e vender agendas.', image: '/products/agendas-2027.webp', url: 'https://agendas.lucronagrafica.com.br/' },
  { title: 'Pack de Calendários 2027', category: 'ARQUIVOS PARA IMPRESSÃO', description: 'Modelos prontos para ampliar as opções de produtos da sua gráfica.', image: '/products/calendarios-2027.webp', url: 'https://calendarios.lucronagrafica.com.br/' }
];

function Brand() {
  return <a className="brand" href="#inicio"><img src="/logo-lucro-na-grafica.svg" alt="Lucro na Gráfica" /></a>;
}

function ProductCard({ product }) {
  return <article className="product-card">
    <a className="product-image" href={product.url} target="_blank" rel="noreferrer">
      <img src={product.image} alt={product.title} onError={e => { e.currentTarget.style.display = 'none'; }} />
      <span>VER PRODUTO ↗</span>
    </a>
    <div className="product-copy">
      <small>{product.category}</small>
      <h3>{product.title}</h3>
      <p>{product.description}</p>
      <a href={product.url} target="_blank" rel="noreferrer" className="product-link">CONHECER PRODUTO →</a>
    </div>
  </article>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  return <div className="site" id="inicio">
    <div className="top-strip"><div className="container">CONHECIMENTO E RECURSOS PARA QUEM VIVE O MERCADO GRÁFICO</div></div>
    <header className="topbar">
      <div className="container header-inner">
        <Brand />
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={menuOpen}> {menuOpen ? "×" : "☰"} </button>
        <nav className={menuOpen ? 'nav-open' : ''} onClick={() => setMenuOpen(false)}>
          <a href="#inicio">INÍCIO</a><a href="#cursos">TREINAMENTOS</a><a href="#arquivos">ARQUIVOS DIGITAIS</a><a href="#gratuitos">ARQUIVOS GRATUITOS</a>
        </nav>
      </div>
    </header>
    <main>
      <section className="hero hero-fullbleed">
        <div className="hero-desktop-banner">
          <img src="/hero-lucro-fullwidth.webp" alt="Lucro na Gráfica: aprenda, produza e lucre mais, com produtos gráficos sobre uma bancada de madeira" />
          <a className="hero-banner-cta" href="#arquivos" aria-label="Explore nossos arquivos"></a>
        </div>
        <div className="container hero-inner hero-mobile-layout">
          <div className="hero-copy">
            <span className="section-kicker">SEJA BEM-VINDO À LUCRO NA GRÁFICA</span>
            <h1>Aprenda, produza<br/>e <em>lucre mais.</em></h1>
            <p>Um espaço para quem deseja começar no mercado gráfico ou aprimorar os resultados de uma gráfica que já está em funcionamento.</p>
            <a className="orange-button" href="#arquivos">EXPLORE NOSSOS ARQUIVOS <b>→</b></a>
          </div>
          <div className="hero-art hero-art-showcase">
            <picture>
              <img src="/hero-produtos-lucro.webp" alt="Produtos gráficos personalizados da Lucro na Gráfica sobre uma bancada de madeira" />
            </picture>
          </div>
        </div>
      </section>

      <section className="training-band" id="cursos">
        <div className="container training-inner">
          <div className="training-label"><span className="section-kicker">FORMAÇÃO PARA O MERCADO GRÁFICO</span><h2>Venha aprender e <em>decolar!</em></h2><p>Treinamentos práticos para desenvolver habilidades e transformar conhecimento em oportunidade.</p></div>
          <a className="training-feature" href="#curso-corel"><div className="training-feature-art"><span>COREL</span><b>→</b><strong>LUCRO</strong></div><div className="training-feature-copy"><small>EM DESENVOLVIMENTO</small><h3>Do Corel ao Lucro</h3><p>Do primeiro contato com o CorelDRAW à criação de materiais para gráfica rápida.</p><span>CONHEÇA O TREINAMENTO →</span></div></a>
        </div>
      </section>

      <section className="container products-section" id="arquivos">
        <div className="section-title"><div><span className="section-kicker">LOJA DE ARQUIVOS DIGITAIS</span><h2>Materiais para sua gráfica</h2><p>Conheça nossos arquivos e recursos para ampliar seu portfólio de produtos.</p></div><a href="https://lucronagrafica.com.br/" target="_blank" rel="noreferrer">VER TODOS OS PRODUTOS →</a></div>
        <div className="products-grid">{products.map(product => <ProductCard key={product.title} product={product} />)}</div>
      </section>

      <section className="about-graphic" id="grafica">
        <div className="container graphic-inner">
          <div className="graphic-heading"><span className="section-kicker">APRENDA COM A GENTE</span><h2>APRENDA.<br/><em>PRODUZA.</em><br/>LUCRE.</h2><div className="orange-rule"></div></div>
          <div className="graphic-text"><p>Aqui você aprende, na prática, a trabalhar com gráfica rápida: desde a criação de artes e preparação de arquivos até a impressão, produção e acabamento.</p><p>Também compartilhamos conhecimentos sobre produtos para vender, máquinas, materiais, precificação e estratégias para organizar sua gráfica e aumentar o faturamento.</p><p>Conteúdo direto e prático para quem quer começar do zero, desenvolver suas habilidades ou fazer o negócio crescer.</p><a className="dark-button" href="#conteudos">APRENDA COM A LUCRO NA GRÁFICA →</a></div>
        </div>
      </section>

      <section className="container day-section" id="conteudos">
        <div className="day-copy"><span className="section-kicker">NA PRÁTICA</span><h2>O dia a dia de<br/>uma <em>gráfica</em></h2><p>Conheça melhor os produtos, equipamentos, materiais e etapas de produção que fazem parte da rotina de uma gráfica rápida.</p><p>Nosso objetivo é compartilhar conteúdo que ajude você a tomar decisões melhores e desenvolver seu negócio.</p><a className="orange-button" href="https://www.instagram.com/lucronagrafica/" target="_blank" rel="noreferrer">VER REELS NO INSTAGRAM <b>↗</b></a></div>
        <a className="video-panel" href="https://www.instagram.com/lucronagrafica/" target="_blank" rel="noreferrer"><div className="play-button">▶</div><span>REELS DO INSTAGRAM</span><strong>DICAS RÁPIDAS<br/>PARA SUA GRÁFICA</strong><small>VEJA MAIS NO INSTAGRAM ↗</small></a>
      </section>

      <section className="community-band" id="comunidade">
        <div className="container community-inner">
          <div className="community-symbol"><span>LG</span><i>+</i></div>
          <div className="community-copy"><span className="section-kicker">CRESÇA JUNTO COM A GENTE</span><h2>SUA GRÁFICA NÃO PRECISA<br/><em>CRESCER SOZINHA!</em></h2><p>Em breve, um espaço para trocar experiências, tirar dúvidas e compartilhar dicas, novidades e oportunidades do mercado gráfico.</p></div>
          <span className="community-status">COMUNIDADE EM BREVE</span>
        </div>
      </section>

      <section className="free-band" id="gratuitos"><div className="container free-inner"><div><span className="section-kicker">CONTEÚDOS E MATERIAIS</span><h2>Conhecimento que<br/><em>faz diferença.</em></h2></div><p>Explore dicas, materiais gratuitos e conteúdos para desenvolver suas habilidades e melhorar o dia a dia da sua gráfica.</p><a className="orange-button" href="https://www.instagram.com/lucronagrafica/" target="_blank" rel="noreferrer">ACOMPANHE AS NOVIDADES ↗</a></div></section>

      <section className="container about-founder" id="sobre"><div className="founder-mark"><Brand/><span>CONHECIMENTO • PRÁTICA • RESULTADO</span></div><div className="founder-copy"><span className="section-kicker">SOBRE A LUCRO NA GRÁFICA</span><h2>Olá, seja bem-vindo!</h2><p>A Lucro na Gráfica é um projeto criado para compartilhar conhecimento com pessoas que desejam começar no ramo de gráfica rápida e com profissionais que já atuam no mercado.</p><p>Aqui reunimos produtos digitais, treinamentos e conteúdos sobre criação, impressão, papelaria personalizada, brindes e gestão de gráfica.</p><a className="product-link" href="https://www.instagram.com/lucronagrafica/" target="_blank" rel="noreferrer">ACOMPANHE NOSSO TRABALHO ↗</a></div></section>
    </main>
    <a className="whatsapp-float" href="https://wa.me/5583993366952?text=Ol%C3%A1!%20Vim%20pelo%20site%20Lucro%20na%20Gr%C3%A1fica." target="_blank" rel="noreferrer" aria-label="Fale com a Lucro na Gráfica pelo WhatsApp"><span className="whatsapp-icon">☏</span><span>Fale conosco</span></a>
    <nav className="mobile-dock" aria-label="Navegação rápida">
      <a href="#inicio"><span>⌂</span>Início</a>
      <a href="#cursos"><span>▣</span>Cursos</a>
      <a href="#arquivos"><span>▤</span>Arquivos</a>
      <a href="#gratuitos"><span>☆</span>Gratuitos</a>
      <a href="#sobre"><span>◎</span>Sobre</a>
    </nav>
    <footer><div className="container footer-inner"><Brand/><p>Recursos e conhecimento para fazer sua gráfica evoluir.</p><div className="footer-social"><a href="https://www.instagram.com/lucronagrafica/" target="_blank" rel="noreferrer">Instagram ↗</a><a href="https://www.tiktok.com/@lucronagrafica" target="_blank" rel="noreferrer">TikTok ↗</a><a href="https://youtube.com/@lucronagrafica" target="_blank" rel="noreferrer">YouTube ↗</a></div><small>© 2026 LUCRO NA GRÁFICA</small></div></footer>
  </div>;
}
