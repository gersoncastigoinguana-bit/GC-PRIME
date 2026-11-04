import React from "react";
import "./index.css";

const items = [
  { number: "01", title: "Biscoitos e Bolachas", text: "Ideias crocantes e saborosas para acompanhar o chá, o pequeno-almoço e os lanches em família.", image: "/images/biscoitos-bolachas.jpg", tag: "PARA PARTILHAR" },
  { number: "02", title: "Batidos, Shakes e Smoothies", text: "Combinações coloridas com frutas e ingredientes variados para refrescar os teus dias.", image: "/images/batidos-shakes.jpg", tag: "FRESCURA NO COPO" },
  { number: "03", title: "Doces e Salgados", text: "Inspiração para preparar sobremesas, salgados e pequenas delícias para diferentes ocasiões.", image: "/images/doces-salgados.jpg", tag: "PARA TODA A OCASIÃO" },
];

function App() {
  const checkout = (import.meta as any).env.VITE_CHECKOUT_URL || "#oferta";
  return <main>
    <div className="announcement"><span>🍪 UMA COLECÇÃO PARA QUEM AMA COZINHAR</span><span>Receitas para tornar cada momento mais saboroso</span></div>
    <header className="nav"><a className="brand" href="#">SABOR<span> & </span>AROMA</a><a className="nav-cta" href="#oferta">VER A OFERTA <b>↗</b></a></header>
    <section className="hero">
      <div className="hero-copy">
        <div className="eyebrow"><i/> DESCOBRE O PRAZER DE PREPARAR EM CASA</div>
        <h1>Mais sabor.<br/><em>Mais criatividade.</em><br/>Mais momentos felizes.</h1>
        <p>Queres variar as receitas aí de casa? Descobre uma colecção digital com ideias de bolachas, batidos, doces e salgados para te inspirar na cozinha.</p>
        <div className="hero-price"><div><small>COLECÇÃO DIGITAL COMPLETA</small><strong>247 <span>MT</span></strong></div><a className="button" href={checkout}>QUERO O MEU EBOOK <b>→</b></a></div>
        <div className="micro-trust"><span>✓ Consulta digital</span><span>✓ Ideias para várias ocasiões</span><span>✓ Ao teu ritmo</span></div>
      </div>
      <div className="hero-visual"><img src="/images/doces-salgados.jpg" alt="Mesa com doces e salgados preparados em casa"/><div className="round-stamp">FEITO<br/>COM <b>AMOR</b><span>♥</span></div><div className="photo-caption">A inspiração que faltava na tua cozinha.</div></div>
    </section>
    <section className="intro section"><div className="eyebrow centered">UM MUNDO DE SABORES À TUA ESPERA</div><h2>O que podes explorar<br/><em>nesta colecção?</em></h2><p>Três temas deliciosos para despertar ideias, experimentar combinações e preparar momentos especiais.</p></section>
    <section className="cards">{items.map((item)=><article className="recipe-card" key={item.number}><div className="card-image"><img src={item.image} alt={item.title}/><span>{item.number}</span></div><div className="card-body"><small>{item.tag}</small><h3>{item.title}</h3><p>{item.text}</p></div></article>)}</section>
    <section className="why"><div className="why-inner"><div><span className="why-icon">📖</span><h3>Consulta quando quiseres</h3><p>Material digital para teres as tuas ideias de receitas sempre à mão.</p></div><div><span className="why-icon">🥣</span><h3>Experimenta ao teu ritmo</h3><p>Escolhe o que te apetece preparar e dá asas à criatividade.</p></div><div><span className="why-icon">❤️</span><h3>Partilha bons momentos</h3><p>Inspira-te para preparar algo especial para quem mais gostas.</p></div></div></section>
    <section className="offer section" id="oferta"><div className="offer-photo"><img src="/images/batidos-shakes.jpg" alt="Batidos e smoothies coloridos"/><div className="offer-label">O TEU PRÓXIMO<br/><b>MOMENTO DELICIOSO</b></div></div><div className="offer-copy"><div className="eyebrow"><i/> A TUA COZINHA, MAIS CRIATIVA</div><h2>Está na hora de dar um novo sabor aos teus dias!</h2><p>Adquire a colecção digital e descobre novas ideias para preparar em casa. Seja para um lanche, uma sobremesa ou para surpreender a família, há sempre uma receita para experimentar.</p><div className="price-box"><small>ACESSO À COLECÇÃO DIGITAL</small><strong>247 <span>MT</span></strong><small>Pagamento único · Produto digital</small></div><a className="button button-wide" href={checkout}>QUERO O MEU EBOOK <b>→</b></a><div className="safe-note">🔒 Antes de concluir, confirma os detalhes de pagamento e entrega apresentados no checkout.</div></div></section>
    <section className="last-call"><div className="eyebrow centered">COMEÇA COM UMA RECEITA</div><h2>Os melhores momentos também<br/>se preparam na cozinha.</h2><a className="button" href={checkout}>QUERO O MEU EBOOK · 247 MT <b>→</b></a></section>
    <footer><a className="brand" href="#">SABOR<span> & </span>AROMA</a><p>Mais inspiração para os teus momentos à mesa.</p><small>Produto digital. As receitas e os resultados dependem dos ingredientes, utensílios e modo de preparação utilizados.</small></footer>
  </main>;
}
export default App;
