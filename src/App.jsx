import { useMemo, useState } from 'react';

const products = [
  { title: 'Catálogo de Produtos e Preços', category: 'Gestão e vendas', type: 'Arquivo digital', art: 'R$', tone: 'orange' },
  { title: 'Pack de Agendas 2027', category: 'Papelaria', type: 'Pack de arquivos', art: '2027', tone: 'plum' },
  { title: 'Pack de Calendários', category: 'Papelaria', type: 'Arquivo digital', art: 'CAL', tone: 'blue' },
  { title: 'Tabelas de Preços para Gráfica', category: 'Gestão e vendas', type: 'Material editável', art: 'R$', tone: 'green' },
];
const categories = ['Todos', 'Gestão e vendas', 'Papelaria', 'Gráfica rápida', 'Brindes'];

function Brand({ footer = false }) {
  return <a className={`brand ${footer ? 'brand-footer' : ''}`} href="#inicio" aria-label="Lucro na Gráfica - início">
    <img src="/logo-lucro-na-grafica.svg" alt="Lucro na Gráfica" />
  </a>;
}

function ProductCard({ product, index }) {
  return <article className="product-card">
    <div className={`cover ${product.tone}`}>
      <span className="cover-label">LUCRO NA GRÁFICA</span>
      <strong>{product.art}</strong>
      <span className="cover-foot">MATERIAL PROFISSIONAL <i>0{index + 1}</i></span>
    </div>
    <div className="product-meta"><small>{product.category}</small><h3>{product.title}</h3><span>{product.type}<b>↗</b></span></div>
  </article>;
}

export default function App() {
  const [category, setCategory] = useState('Todos');
  const [query, setQuery] = useState('');
  const filtered = useMemo(() => products.filter(p =>
    (category === 'Todos' || p.category === category) &&
    p.title.toLowerCase().includes(query.toLowerCase())
  ), [category, query]);

  return <div className="site">
    <header className="topbar">
      <Brand />
      <nav><a className="active" href="#inicio">Início</a><a href="#biblioteca">Biblioteca</a><a href="#gratuitos">Gratuitos</a><a href="#cursos">Cursos</a></nav>
      <div className="account"><button>Entrar</button><button className="orange-btn">Criar conta</button></div>
    </header>

    <main>
      <section className="hero" id="inicio">
        <div className="hero-copy">
          <span className="overline"><i /> PLATAFORMA OFICIAL LUCRO NA GRÁFICA</span>
          <h1>Tudo para sua gráfica<br/>crescer e <em>lucrar.</em></h1>
          <p>Arquivos profissionais, ferramentas e conhecimento para quem quer começar ou levar sua gráfica a um novo nível.</p>
          <div className="hero-links"><a className="orange-btn" href="#biblioteca">Explorar biblioteca <b>↗</b></a><a href="#gratuitos">Acessar materiais gratuitos</a></div>
          <div className="hero-proof"><span><b>01</b> ARQUIVOS PROFISSIONAIS</span><span><b>02</b> CONHECIMENTO PRÁTICO</span><span><b>03</b> FOCO EM RESULTADOS</span></div>
        </div>
        <div className="hero-visual" aria-hidden="true"><div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/><div className="hero-brand-card"><img src="/logo-lucro-na-grafica.svg" alt="" /><span>CRIE • PRODUZA • LUCRE</span></div><div className="hero-stamp">DO ARQUIVO<br/>À VENDA.</div></div>
        <div className="hero-bottom"><span>CONHECIMENTO QUE MOVIMENTA SUA GRÁFICA</span><span>01 — 04</span></div>
      </section>

      <section className="section" id="biblioteca">
        <div className="section-head"><div><small>ESCOLHAS DE QUEM FAZ ACONTECER</small><h2>Mais procurados<span>.</span></h2></div><a href="#explorar">Ver biblioteca completa ↗</a></div>
        <div className="cards">{products.map((p,i)=><ProductCard key={p.title} product={p} index={i}/>)}</div>
      </section>

      <section className="section browse" id="explorar">
        <div className="section-head"><div><small>ENCONTRE O MATERIAL CERTO</small><h2>Explore a biblioteca<span>.</span></h2></div><label className="search">⌕ <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Buscar arquivos e produtos..."/></label></div>
        <div className="filters">{categories.map(c=><button key={c} onClick={()=>setCategory(c)} className={category===c?'chosen':''}>{c}</button>)}</div>
        <div className="cards">{filtered.length ? filtered.map((p,i)=><ProductCard key={p.title} product={p} index={i}/>) : <p className="empty">Nenhum material encontrado. Tente outra busca.</p>}</div>
      </section>

      <section className="free" id="gratuitos"><div><small>CONTEÚDO PARA IMPULSIONAR SUA GRÁFICA</small><h2>Aprenda, aplique<br/>e <em>cresça.</em></h2><p>Materiais gratuitos para colocar novas ideias em prática e melhorar seus resultados no dia a dia.</p><a className="orange-btn" href="#biblioteca">Explorar materiais gratuitos ↗</a></div><div className="free-art"><span>GRÁTIS</span><b>BAIXE<br/>APRENDA<br/>APLIQUE<span>.</span></b></div></section>

      <section className="section courses" id="cursos"><div className="section-head"><div><small>EVOLUA SUAS HABILIDADES</small><h2>Conhecimento que vira resultado<span>.</span></h2></div></div><div className="course"><div><small>FORMAÇÃO • EM BREVE</small><h3>Do Corel ao Lucro</h3><p>Aprenda CorelDRAW aplicado à rotina de uma gráfica rápida, da criação à produção.</p><label>EM DESENVOLVIMENTO</label></div><div className="course-art">COREL<br/><b>→</b><br/>LUCRO</div></div></section>
    </main>
    <footer><Brand footer/><span>Feito para quem transforma impressão em negócio.</span><small>© 2026 LUCRO NA GRÁFICA</small></footer>
  </div>;
}