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
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Abrir menu">☰</button>
        <nav className={menuOpen ? 'nav-open' : ''} onClick={() => setMenuOpen(false)}>
          <a href="#inicio">INÍCIO</a><a href="#cursos">CURSOS</a><a href="#arquivos">ARQUIVOS</a><a href="#grafica">GRÁFICA RÁPIDA</a><a href="#conteudos">CONTEÚDOS</a><a href="#sobre">SOBRE</a>
        </nav>
      </div>
    </header>
    <main>
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-copy">
            <span className="section-kicker">SEJA BEM-VINDO À LUCRO NA GRÁFICA</span>
            <h1>Aprenda, produza<br/>e <em>lucre mais.</em></h1>
            <p>Um espaço para quem deseja começar no mercado gráfico ou aprimorar os resultados de uma gráfica que já está em funcionamento.</p>
            <a className="orange-button" href="#arquivos">EXPLORE NOSSOS ARQUIVOS <b>→</b></a>
          </div>
          <div className="hero-art">
            <div className="hero-art-orange"></div>
            <div className="hero-paper paper-one"><span>IDEIA</span><b>CRIAR</b><small>DESIGN • IMPRESSÃO</small></div>
            <div className="hero-paper paper-two"><span>SEU NEGÓCIO</span><b>DO ZERO<br/>AO LUCRO</b><small>LUCRO NA GRÁFICA</small></div>
            <div className="hero-dot">+</div>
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
          <div className="graphic-heading"><span className="section-kicker">ENTENDA O MERCADO</span><h2>GRÁFICA<br/><em>RÁPIDA</em></h2><div className="orange-rule"></div></div>
          <div className="graphic-text"><p>O mercado gráfico está em constante transformação. Novas tecnologias, equipamentos mais acessíveis e diferentes formas de produzir abriram espaço para pequenos negócios e empreendedores.</p><p>Para aproveitar essas oportunidades, é importante conhecer os processos, entender os materiais, calcular custos e acompanhar as mudanças do setor.</p><p>A Lucro na Gráfica compartilha experiências, materiais e orientações para ajudar quem está começando e também quem já trabalha com impressão, personalizados e papelaria.</p><a className="dark-button" href="#conteudos">APRENDA COM NOSSOS CONTEÚDOS →</a></div>
        </div>
      </section>

      <section className="container day-section" id="conteudos">
        <div className="day-copy"><span className="section-kicker">NA PRÁTICA</span><h2>O dia a dia de<br/>uma <em>gráfica</em></h2><p>Conheça melhor os produtos, equipamentos, materiais e etapas de produção que fazem parte da rotina de uma gráfica rápida.</p><p>Nosso objetivo é compartilhar conteúdo que ajude você a tomar decisões melhores e desenvolver seu negócio.</p><a className="orange-button" href="https://youtube.com/@lucronagrafica" target="_blank" rel="noreferrer">ASSISTA AOS VÍDEOS <b>↗</b></a></div>
        <a className="video-panel" href="https://youtube.com/@lucronagrafica" target="_blank" rel="noreferrer"><div className="play-button">▶</div><span>CONTEÚDO EM VÍDEO</span><strong>APRENDA COM A<br/>LUCRO NA GRÁFICA</strong><small>VISITAR CANAL NO YOUTUBE ↗</small></a>
      </section>

      <section className="free-band" id="gratuitos"><div className="container free-inner"><div><span className="section-kicker">CONTEÚDOS E MATERIAIS</span><h2>Conhecimento que<br/><em>faz diferença.</em></h2></div><p>Explore dicas, materiais gratuitos e conteúdos para desenvolver suas habilidades e melhorar o dia a dia da sua gráfica.</p><a className="orange-button" href="https://www.instagram.com/lucronagrafica/" target="_blank" rel="noreferrer">ACOMPANHE AS NOVIDADES ↗</a></div></section>

      <section className="container about-founder" id="sobre"><div className="founder-mark"><Brand/><span>CONHECIMENTO • PRÁTICA • RESULTADO</span></div><div className="founder-copy"><span className="section-kicker">SOBRE A LUCRO NA GRÁFICA</span><h2>Olá, seja bem-vindo!</h2><p>A Lucro na Gráfica é um projeto criado para compartilhar conhecimento com pessoas que desejam começar no ramo de gráfica rápida e com profissionais que já atuam no mercado.</p><p>Aqui reunimos produtos digitais, treinamentos e conteúdos sobre criação, impressão, papelaria personalizada, brindes e gestão de gráfica.</p><a className="product-link" href="https://www.instagram.com/lucronagrafica/" target="_blank" rel="noreferrer">ACOMPANHE NOSSO TRABALHO ↗</a></div></section>
    </main>
    <footer><div className="container footer-inner"><Brand/><p>Recursos e conhecimento para fazer sua gráfica evoluir.</p><div className="footer-social"><a href="https://www.instagram.com/lucronagrafica/" target="_blank" rel="noreferrer">Instagram ↗</a><a href="https://www.tiktok.com/@lucronagrafica" target="_blank" rel="noreferrer">TikTok ↗</a><a href="https://youtube.com/@lucronagrafica" target="_blank" rel="noreferrer">YouTube ↗</a></div><small>© 2026 LUCRO NA GRÁFICA</small></div></footer>
  </div>;
}
