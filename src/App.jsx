import { useMemo, useRef, useState } from 'react';

const products = [
  { title: 'Catálogo de Produtos e Preços', category: 'Gestão e vendas', type: 'Arquivo digital', art: 'R$', tone: 'orange', tag: 'MAIS VENDIDO' },
  { title: 'Pack de Agendas 2027', category: 'Papelaria', type: 'Pack de arquivos', art: '2027', tone: 'plum', tag: 'NOVO' },
  { title: 'Pack de Calendários', category: 'Papelaria', type: 'Arquivo digital', art: 'CAL', tone: 'blue', tag: 'ARQUIVOS' },
  { title: 'Tabelas de Preços para Gráfica', category: 'Gestão e vendas', type: 'Material editável', art: 'R$', tone: 'green', tag: 'ESSENCIAL' },
  { title: 'Pack de Cartões de Visita', category: 'Gráfica rápida', type: 'Arquivos editáveis', art: 'VISIT', tone: 'sand', tag: 'POPULAR' },
  { title: 'Pack de Sacolas Premium', category: 'Brindes', type: 'Modelos editáveis', art: 'PAPER', tone: 'red', tag: 'DESTAQUE' },
];
const categories = ['Todos', 'Gestão e vendas', 'Papelaria', 'Gráfica rápida', 'Brindes'];

function Brand() {
  return <a className="brand" href="#inicio"><img src="/logo-lucro-na-grafica.svg" alt="Lucro na Gráfica" /></a>;
}

function ProductCard({ product, index }) {
  return <article className="product-card">
    <div className={'cover ' + product.tone}>
      <span className="cover-label">LUCRO NA GRÁFICA</span><span className="cover-tag">{product.tag}</span>
      <strong>{product.art}</strong><span className="cover-foot">MATERIAL PROFISSIONAL <i>0{index + 1}</i></span>
      <span className="cover-play">↗</span>
    </div>
    <div className="product-meta"><small>{product.category}</small><h3>{product.title}</h3><span>{product.type}<b>↗</b></span></div>
  </article>;
}

function ProductRail({ title, eyebrow, items, offset = 0 }) {
  const rail = useRef(null);
  return <section className="rail-section">
    <div className="rail-heading"><div><small>{eyebrow}</small><h2>{title}<span>.</span></h2></div>
      <div className="rail-arrows"><button onClick={() => rail.current.scrollBy({left:-430,behavior:'smooth'})}>‹</button><button onClick={() => rail.current.scrollBy({left:430,behavior:'smooth'})}>›</button></div>
    </div>
    <div className="rail-track" ref={rail}>{items.map((p,i)=><ProductCard key={p.title} product={p} index={offset+i}/>)}</div>
  </section>;
}

export default function App() {
  const [category, setCategory] = useState('Todos');
  const [query, setQuery] = useState('');
  const filtered = useMemo(() => products.filter(p => (category === 'Todos' || p.category === category) && p.title.toLowerCase().includes(query.toLowerCase())), [category, query]);

  return <div className="site" id="inicio">
    <header className="topbar"><Brand />
      <nav><a className="active" href="#inicio">Início</a><a href="#biblioteca">Biblioteca</a><a href="#categorias">Categorias</a><a href="#gratuitos">Gratuitos</a><a href="#cursos">Cursos</a></nav>
      <div className="account"><button>Entrar</button><button className="orange-btn">Criar conta</button></div>
    </header>
    <main>
      <section className="hero"><div className="hero-backdrop"/>
        <div className="hero-copy"><span className="hero-kicker"><i/> PLATAFORMA LUCRO NA GRÁFICA <b>DESTAQUE</b></span>
          <h1>Transforme ideias<br/>em <em>lucro.</em></h1>
          <p>Arquivos profissionais, ferramentas e treinamentos para você produzir melhor, vender mais e fazer sua gráfica crescer.</p>
          <div className="hero-links"><a className="orange-btn" href="#biblioteca">Explorar biblioteca <b>↗</b></a><a className="ghost-link" href="#gratuitos">Ver materiais gratuitos</a></div>
          <div className="hero-caption"><span>EM DESTAQUE</span><b>CATÁLOGO • PAPELARIA • GRÁFICA RÁPIDA</b></div>
        </div>
        <div className="hero-feature-art"><div className="feature-glow"/><div className="feature-sheet sheet-back">IDEIAS QUE<br/>VIRAM LUCRO</div><div className="feature-sheet sheet-front"><small>GUIA PARA SUA GRÁFICA</small><strong>DO ARQUIVO<br/>À VENDA.</strong><span>LUCRO NA GRÁFICA</span></div><div className="feature-orbit">CRIE<br/>PRODUZA<br/>LUCRE</div></div>
      </section>
      <div className="content-wrap" id="biblioteca">
        <ProductRail title="Continue evoluindo" eyebrow="SELEÇÃO PARA SUA GRÁFICA" items={products.slice(0,4)} />
        <ProductRail title="Mais procurados" eyebrow="OS FAVORITOS DA COMUNIDADE" items={[products[0],products[3],products[4],products[5],products[1]]} offset={1}/>
        <section className="category-section" id="categorias"><div className="rail-heading"><div><small>NAVEGUE POR ASSUNTO</small><h2>Explore por categoria<span>.</span></h2></div></div>
          <div className="category-tiles">{categories.slice(1).map((c,i)=><button key={c} className={'category-tile tile-' + i} onClick={()=>{setCategory(c);document.getElementById('explorar').scrollIntoView({behavior:'smooth'});}}><span>0{i+1}</span><strong>{c}</strong><b>↗</b></button>)}</div>
        </section>
        <section className="free" id="gratuitos"><div><small>ACESSO GRATUITO</small><h2>Comece com o que<br/>você já tem. <em>Evolua.</em></h2><p>Materiais gratuitos para aprender, testar ideias e dar o próximo passo na sua gráfica.</p><a className="orange-btn" href="#explorar">Acessar materiais gratuitos ↗</a></div><div className="free-art"><span>GRÁTIS</span><b>BAIXE<br/>APRENDA<br/>APLIQUE<span>.</span></b></div></section>
        <section className="browse" id="explorar"><div className="rail-heading browse-heading"><div><small>TODO O CONTEÚDO EM UM SÓ LUGAR</small><h2>Biblioteca completa<span>.</span></h2></div><label className="search">⌕ <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Buscar arquivos e produtos..."/></label></div>
          <div className="filters">{categories.map(c=><button key={c} onClick={()=>setCategory(c)} className={category===c?'chosen':''}>{c}</button>)}</div>
          <div className="browse-grid">{filtered.length ? filtered.map((p,i)=><ProductCard key={p.title} product={p} index={i}/>) : <p className="empty">Nenhum material encontrado. Tente outra busca.</p>}</div>
        </section>
        <section className="courses" id="cursos"><div className="course-copy"><small>APRENDA • PRATIQUE • LUCRE</small><h2>Conhecimento que<br/>vira <em>resultado.</em></h2><p>Treinamentos pensados para a realidade de quem trabalha com impressão, papelaria e brindes.</p><a className="orange-btn" href="#cursos">Conhecer treinamentos ↗</a></div><div className="course-card"><span>FORMAÇÃO EM DESTAQUE</span><div className="course-mark">COREL <b>→</b> LUCRO</div><h3>Do Corel ao Lucro</h3><p>Do primeiro arquivo à produção profissional.</p><label>EM DESENVOLVIMENTO</label></div></section>
      </div>
    </main>
    <footer><Brand/><span>Feito para quem transforma impressão em negócio.</span><small>© 2026 LUCRO NA GRÁFICA</small></footer>
  </div>;
}