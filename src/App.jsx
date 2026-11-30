import { useEffect, useMemo, useRef, useState } from 'react';

const products = [
  { title: 'Catálogo de Produtos e Preços 2027', category: 'Gestão e vendas', type: '43 páginas • CorelDRAW, Canva e PDF', art: '43 PÁG.', tone: 'orange', tag: 'CATÁLOGO', description: 'Uma apresentação profissional para organizar produtos e preços da sua gráfica.', href: 'https://lucronagrafica.com.br/' },
  { title: 'Pack de Agendas 2027', category: 'Papelaria', type: 'Arquivos digitais', art: '2027', tone: 'plum', tag: 'AGENDAS', description: 'Arquivos prontos para personalizar e produzir agendas na sua gráfica.', href: 'https://agendas.lucronagrafica.com.br/' },
  { title: 'Pack de Calendários', category: 'Papelaria', type: 'Arquivos digitais', art: 'CAL', tone: 'blue', tag: 'CALENDÁRIOS', description: 'Modelos de calendários para ampliar as opções de produtos da sua gráfica.', href: 'https://calendarios.lucronagrafica.com.br/' },
];
const categories = ['Todos', 'Gestão e vendas', 'Papelaria'];
const featured = products;

function Brand() {
  return <a className="brand" href="#inicio"><img src="/logo-lucro-na-grafica.svg" alt="Lucro na Gráfica" /></a>;
}

function ProductCard({ product, index }) {
  return <a className="product-card product-card-link" href={product.href} target="_blank" rel="noreferrer">
    <div className={'cover ' + product.tone}>
      <span className="cover-label">LUCRO NA GRÁFICA</span><span className="cover-tag">{product.tag}</span>
      <strong>{product.art}</strong><span className="cover-foot">MATERIAL PROFISSIONAL <i>0{index + 1}</i></span>
      <span className="cover-play">↗</span>
    </div>
    <div className="product-meta"><small>{product.category}</small><h3>{product.title}</h3><span>{product.type}<b>↗</b></span></div>
  </a>;
}

function ProductRail({ title, eyebrow, items, offset = 0 }) {
  const rail = useRef(null);
  return <section className="rail-section">
    <div className="rail-heading"><div><small>{eyebrow}</small><h2>{title}<span>.</span></h2></div>
      <div className="rail-arrows"><button aria-label="Voltar produtos" onClick={() => rail.current.scrollBy({left:-430,behavior:'smooth'})}>‹</button><button aria-label="Avançar produtos" onClick={() => rail.current.scrollBy({left:430,behavior:'smooth'})}>›</button></div>
    </div>
    <div className="rail-track" ref={rail}>{items.map((p,i)=><ProductCard key={p.title} product={p} index={offset+i}/>)}</div>
  </section>;
}

export default function App() {
  const [category, setCategory] = useState('Todos');
  const [query, setQuery] = useState('');
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStart = useRef(null);
  const current = featured[slide];

  useEffect(() => {
    if (paused) return undefined;
    const timer = window.setInterval(() => setSlide(value => (value + 1) % featured.length), 7000);
    return () => window.clearInterval(timer);
  }, [paused]);

  const changeSlide = direction => setSlide(value => (value + direction + featured.length) % featured.length);
  const filtered = useMemo(() => products.filter(p => (category === 'Todos' || p.category === category) && p.title.toLowerCase().includes(query.toLowerCase())), [category, query]);

  return <div className="site" id="inicio">
    <header className="topbar"><Brand />
      <nav><a className="active" href="#inicio">Início</a><a href="#biblioteca">Loja</a><a href="#categorias">Categorias</a><a href="#gratuitos">Gratuitos</a><a href="#cursos">Cursos</a></nav>
    </header>
    <main>
      <section className={'hero hero-' + current.tone} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onTouchStart={e => {touchStart.current=e.touches[0].clientX;}} onTouchEnd={e => {if(touchStart.current!==null){const delta=e.changedTouches[0].clientX-touchStart.current;if(Math.abs(delta)>45)changeSlide(delta<0?1:-1);touchStart.current=null;}}}>
        <div className="hero-backdrop"/>
        <div className="hero-copy" key={current.title}><span className="hero-kicker"><i/> PLATAFORMA LUCRO NA GRÁFICA <b>{current.tag}</b></span>
          <h1>{current.title === 'Catálogo de Produtos e Preços' ? <>Transforme ideias<br/>em <em>lucro.</em></> : <>{current.title}<br/><em>para sua gráfica.</em></>}</h1>
          <p>{current.description}</p>
          <div className="hero-links"><a className="orange-btn" href={current.href} target="_blank" rel="noreferrer">Conhecer produto <b>↗</b></a><a className="ghost-link" href="#biblioteca">Ver os 3 produtos</a></div>
          <div className="hero-caption"><span>EM DESTAQUE</span><b>{current.category.toUpperCase()} • LUCRO NA GRÁFICA</b></div>
        </div>
        <div className="hero-feature-art" key={current.art}><div className="feature-glow"/><div className={'feature-sheet sheet-back ' + current.tone}>{current.art}</div><div className="feature-sheet sheet-front"><small>{current.tag}</small><strong>{current.title.toUpperCase()}</strong><span>LUCRO NA GRÁFICA</span></div><div className="feature-orbit">CRIE<br/>PRODUZA<br/>LUCRE</div></div>
        <div className="hero-controls"><button onClick={() => changeSlide(-1)} aria-label="Banner anterior">‹</button><div className="hero-dots">{featured.map((item,i)=><button key={item.title} className={slide===i?'selected':''} onClick={()=>setSlide(i)} aria-label={'Mostrar banner '+(i+1)}/>)}</div><button onClick={() => changeSlide(1)} aria-label="Próximo banner">›</button><span>{String(slide+1).padStart(2,'0')} / {String(featured.length).padStart(2,'0')}</span></div>
      </section>
      <div className="content-wrap" id="biblioteca">
        <ProductRail title="Continue evoluindo" eyebrow="SELEÇÃO PARA SUA GRÁFICA" items={products} />
        <ProductRail title="Mais procurados" eyebrow="OS FAVORITOS DA COMUNIDADE" items={[products[0],products[3],products[4],products[5],products[1]]} offset={1}/>
        <section className="category-section" id="categorias"><div className="rail-heading"><div><small>NAVEGUE POR ASSUNTO</small><h2>Explore por categoria<span>.</span></h2></div></div>
          <div className="category-tiles">{categories.slice(1).map((c,i)=><button key={c} className={'category-tile tile-' + i} onClick={()=>{setCategory(c);document.getElementById('explorar').scrollIntoView({behavior:'smooth'});}}><span>0{i+1}</span><strong>{c}</strong><b>↗</b></button>)}</div>
        </section>
        <section className="free" id="gratuitos"><div><small>ACESSO GRATUITO</small><h2>Comece com o que<br/>você já tem. <em>Evolua.</em></h2><p>Materiais gratuitos para aprender, testar ideias e dar o próximo passo na sua gráfica.</p><span className="orange-btn free-soon">Novidades em breve</span></div><div className="free-art"><span>GRÁTIS</span><b>BAIXE<br/>APRENDA<br/>APLIQUE<span>.</span></b></div></section>
        <section className="browse" id="explorar"><div className="rail-heading browse-heading"><div><small>TODO O CONTEÚDO EM UM SÓ LUGAR</small><h2>Biblioteca completa<span>.</span></h2></div><label className="search">⌕ <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Buscar arquivos e produtos..."/></label></div>
          <div className="filters">{categories.map(c=><button key={c} onClick={()=>setCategory(c)} className={category===c?'chosen':''}>{c}</button>)}</div>
          <div className="browse-grid">{filtered.length ? filtered.map((p,i)=><ProductCard key={p.title} product={p} index={i}/>) : <p className="empty">Nenhum material encontrado. Tente outra busca.</p>}</div>
        </section>
        <section className="courses" id="cursos"><div className="course-copy"><small>EM BREVE</small><h2>Novos conteúdos<br/>para sua <em>gráfica.</em></h2><p>Estamos preparando novidades para ajudar você a evoluir no mercado gráfico.</p></div><div className="course-card"><span>PRÓXIMOS LANÇAMENTOS</span><div className="course-mark">+ <b>IDEIAS</b></div><h3>Vem mais por aí</h3><p>Novos materiais e treinamentos estão sendo preparados.</p><label>EM BREVE</label></div></section>
      </div>
    </main>
    <footer><div className="footer-main"><Brand/><span>Feito para quem transforma impressão em negócio.</span><small>© 2026 LUCRO NA GRÁFICA</small></div><div className="social-area" id="redes"><strong>ACOMPANHE NAS REDES</strong><div><a href="https://www.instagram.com/lucronagrafica/" target="_blank" rel="noreferrer">Instagram ↗</a><span>Facebook</span><a href="https://youtube.com/@lucronagrafica" target="_blank" rel="noreferrer">YouTube ↗</a><a href="https://www.tiktok.com/@lucronagrafica" target="_blank" rel="noreferrer">TikTok ↗</a></div></div></footer>
  </div>;
}