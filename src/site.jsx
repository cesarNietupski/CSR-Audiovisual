import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import WarpText from './components/WarpText';
import GooeyNav from './components/GooeyNav';
import Masonry from './components/Masonry';
import SpotlightCard from './components/SpotlightCard';

const { site, capa, portfolio, planos, contato } = window.CSR_CONTEUDO;
const navigation = ['inicio', 'portfolio', 'planos', 'contato'].map((section) => ({
  label: site.menu[section],
  href: `#${section}`,
}));

const brazilianReal = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
  trailingZeroDisplay: 'stripIfInteger',
});

function Navigation() {
  const [active, setActive] = useState(() => (
    Math.max(0, navigation.findIndex((item) => item.href === window.location.hash))
  ));

  useEffect(() => {
    const header = document.querySelector('.site-header');
    const sections = navigation.slice(1).map(({ href }) => document.getElementById(href.slice(1)));
    const page = document.scrollingElement;
    let frame = null;

    const syncSection = () => {
      frame = null;
      const maxScroll = page.scrollHeight - page.clientHeight;
      if (maxScroll > 0 && page.scrollTop >= maxScroll - 2) {
        setActive(navigation.length - 1);
        return;
      }

      const headerBottom = header.getBoundingClientRect().bottom;
      const selectionLine = headerBottom + (page.clientHeight - headerBottom) * 0.2;
      const section = sections.findLastIndex((element) => element.getBoundingClientRect().top <= selectionLine);
      setActive(section + 1);
    };

    const scheduleSync = () => {
      if (frame === null) frame = requestAnimationFrame(syncSection);
    };

    const observer = new ResizeObserver(scheduleSync);
    const events = ['scroll', 'resize', 'hashchange', 'pageshow'];
    for (const element of [header, ...sections]) observer.observe(element);
    for (const event of events) window.addEventListener(event, scheduleSync, { passive: true });
    scheduleSync();

    return () => {
      if (frame !== null) cancelAnimationFrame(frame);
      observer.disconnect();
      for (const event of events) window.removeEventListener(event, scheduleSync);
    };
  }, []);

  return (
    <GooeyNav
      items={navigation}
      ariaLabel={site.rotuloNavegacao}
      initialActiveIndex={0}
      activeIndex={active}
      theme="dark"
      size="md"
      frame
      particleCount={15}
      spread={56}
      animationTime={600}
      timeVariance={300}
      gooeyness={0.5}
      wobble={0.5}
      hoverEffect
    />
  );
}

function PlanCards() {
  return planos.lista.map(({ nome, descricao, preco, itens }, index) => {
    const link = new URL(contato.whatsapp.url, document.baseURI);
    if (planos.mensagem) link.searchParams.set('text', planos.mensagem.replaceAll('{plano}', () => nome));

    return (
      <SpotlightCard
        key={index}
        className="plan-card"
        theme="dark"
        spotlightColor="#ffffff"
        intensity={0.25}
        spotlightSize={130}
        softness={1}
        shape="circle"
        borderGlow={0.3}
        proximity={170}
        smoothing={0.05}
        grain={0}
        ambient={false}
        flare
      >
        <article>
          <h3>{nome}</h3>
          <p className="plan-price">{typeof preco === 'number' ? brazilianReal.format(preco) : preco}</p>
          <p className="plan-description">{descricao}</p>
          <ul className="plan-inclusions">
            {itens.map((item, itemIndex) => <li key={itemIndex}>{item}</li>)}
          </ul>
          <a href={link.href} target="_blank" rel="noopener noreferrer" aria-label={planos.rotuloBotao.replaceAll('{plano}', () => nome)}>
            {planos.botao}
          </a>
        </article>
      </SpotlightCard>
    );
  });
}

const galleries = portfolio.galerias
  .map((gallery, id) => ({ ...gallery, id }))
  .filter((gallery) => gallery.fotos.length > 0);
const categories = [...new Set([...portfolio.categorias, ...galleries.map(({ categoria }) => categoria)])];
const warmedThumbnails = new Set();

function warmGallery(gallery) {
  if (navigator.connection?.saveData) return;
  for (const { miniatura } of gallery.fotos.slice(0, 3)) {
    if (!miniatura || warmedThumbnails.has(miniatura)) continue;
    warmedThumbnails.add(miniatura);
    const preview = new Image();
    preview.fetchPriority = 'low';
    preview.src = miniatura;
  }
}

function Gallery({ gallery, onClose }) {
  const title = useRef(null);
  useLayoutEffect(() => {
    title.current.focus({ preventScroll: true });
    title.current.scrollIntoView({ block: 'start' });
  }, []);

  const items = gallery.fotos.map((photo, index) => ({
    id: String(index),
    img: photo.arquivo,
    thumbnail: photo.miniatura,
    priority: index < 3,
    alt: photo.descricao,
    title: photo.legenda,
    width: photo.largura,
    height: photo.altura,
  }));

  return (
    <section className="project-gallery" aria-labelledby="project-gallery-title">
      <div className="project-heading">
        <h3 id="project-gallery-title" ref={title} tabIndex={-1}>{gallery.titulo}</h3>
        <button onClick={onClose} type="button" className="gallery-close">{portfolio.fecharGaleria}</button>
      </div>
      <Masonry
        items={items}
        columnWidth={240}
        gap={12}
        radius={12}
        animateFrom="none"
        hoverEffect="zoom"
        captions="hover"
        loading="lazy"
        labels={portfolio.visualizador}
        lightbox
        draggable
      />
    </section>
  );
}

function Portfolio() {
  const [category, setCategory] = useState(null);
  const [selected, setSelected] = useState(null);
  const sourceLink = useRef(null);
  const visible = galleries.filter((gallery) => category === null || gallery.categoria === category);

  function filter(nextCategory) {
    setCategory(nextCategory);
    setSelected(null);
  }

  function closeGallery() {
    setSelected(null);
    sourceLink.current?.focus();
  }

  return (
    <>
      <div className="filters" role="group" aria-label={portfolio.filtrar}>
        <button type="button" aria-pressed={category === null} onClick={() => filter(null)}>{portfolio.todos}</button>
        {categories.map((name) => (
          <button key={name} type="button" aria-pressed={category === name} onClick={() => filter(name)}>{name}</button>
        ))}
      </div>
      <p className="visually-hidden" role="status">
        {visible.length === 1 ? portfolio.umaGaleriaVisivel : portfolio.galeriasVisiveis.replaceAll('{total}', visible.length)}
      </p>
      {visible.length > 0 ? (
        <div className="gallery">
          {visible.map((gallery) => {
            const cover = gallery.fotos[0];
            return (
              <article key={gallery.id} className="gallery-card" data-category={gallery.categoria.toLowerCase()}>
                <a
                  className="gallery-image"
                  href={cover.arquivo}
                  aria-label={portfolio.abrirGaleria.replaceAll('{galeria}', () => gallery.titulo)}
                  aria-controls="portfolio-gallery"
                  aria-expanded={gallery === selected}
                  onPointerEnter={() => warmGallery(gallery)}
                  onFocus={() => warmGallery(gallery)}
                  onClick={(event) => {
                    if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
                    event.preventDefault();
                    sourceLink.current = event.currentTarget;
                    setSelected(gallery);
                  }}
                >
                  <img src={cover.miniatura || cover.arquivo} alt={cover.descricao} width={cover.largura} height={cover.altura} loading="lazy" />
                </a>
                <div className="gallery-meta"><h3>{gallery.titulo}</h3><span>{gallery.categoria}</span></div>
              </article>
            );
          })}
        </div>
      ) : <p className="demo-note">{portfolio.semGalerias}</p>}
      <div id="portfolio-gallery">
        {selected && <Gallery key={selected.id} gallery={selected} onClose={closeGallery} />}
      </div>
    </>
  );
}

createRoot(document.getElementById('site-navigation')).render(<Navigation />);
createRoot(document.getElementById('portfolio-conteudo')).render(<Portfolio />);
createRoot(document.getElementById('hero-warp')).render(
  <WarpText
    text={capa.texto}
    warpStrength={0.08}
    warpScale={1.7}
    speed={0.55}
    lens="bulge"
    pointerInfluence={0.42}
    pointerStrength={0.38}
    refraction={0.018}
    chromatic={0.35}
    idleDrift={0.2}
    ripple
    clickRipple
    intro
    fontSize="clamp(3rem, 10vw, 9rem)"
    fontWeight={800}
    style={{ height: '320px' }}
    color={null}
    letterSpacing="-0.06em"
  />,
);
createRoot(document.getElementById('plan-cards')).render(<PlanCards />);
