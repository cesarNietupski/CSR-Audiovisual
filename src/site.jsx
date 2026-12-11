import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import WarpText from './components/WarpText';
import GooeyNav from './components/GooeyNav';
import Masonry from './components/Masonry';
import SpotlightCard from './components/SpotlightCard';

const navigation = [
  { label: 'Início', href: '#inicio' },
  { label: 'Portfólio', href: '#portfolio' },
  { label: 'Planos', href: '#planos' },
  { label: 'Contato', href: '#contato' },
];

const plans = [
  {
    name: 'Retrato Urbano',
    description: 'Ensaio individual ao ar livre, com a cidade como cenário.',
    price: 290,
    inclusions: ['Até 1 hora de ensaio', '1 locação externa', '10 fotos editadas'],
  },
  {
    name: 'Street Session',
    description: 'Ensaio para explorar diferentes looks e locações urbanas.',
    price: 590,
    inclusions: ['Até 2 horas de ensaio', 'Até 2 locações', '25 fotos editadas'],
  },
  {
    name: 'Editorial',
    description: 'Projeto para marcas e criadores, com direção visual e planejamento de locações.',
    price: 990,
    inclusions: ['Até 4 horas de ensaio', 'Planejamento de looks e locações', '45 fotos editadas'],
  },
];

const brazilianReal = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
  maximumFractionDigits: 0,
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
  const contactLink = document.getElementById('whatsapp-contact').href;

  return plans.map((plan) => {
    const link = new URL(contactLink);
    link.searchParams.set('text', `Olá, CSR AudioVisual! Gostaria de saber mais sobre o plano ${plan.name}.`);

    return (
      <SpotlightCard
        key={plan.name}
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
          <h3>{plan.name}</h3>
          <p className="plan-price">{brazilianReal.format(plan.price)}</p>
          <p className="plan-description">{plan.description}</p>
          <ul className="plan-inclusions">
            {plan.inclusions.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <a href={link.href} target="_blank" rel="noopener noreferrer" aria-label={`Consultar ${plan.name} pelo WhatsApp`}>
            Consultar no WhatsApp
          </a>
        </article>
      </SpotlightCard>
    );
  });
}

const cards = [...document.querySelectorAll('.gallery-card')];
const photographs = cards.map((card) => {
  const photo = card.querySelector('img');
  return {
    id: card.dataset.category,
    title: card.querySelector('h3').textContent,
    img: photo.getAttribute('src'),
    width: Number(photo.getAttribute('width')),
    height: Number(photo.getAttribute('height')),
    alt: photo.alt,
  };
});

function Gallery({ items, onClose }) {
  const title = useRef(null);
  useLayoutEffect(() => {
    title.current.focus({ preventScroll: true });
    title.current.scrollIntoView({ block: 'start' });
  }, []);

  return (
    <section className="project-gallery" aria-labelledby="project-gallery-title">
      <div className="project-heading">
        <h3 id="project-gallery-title" ref={title} tabIndex={-1}>{items[0].title}</h3>
        <button onClick={onClose} type="button" className="gallery-close">Fechar galeria</button>
      </div>
      <Masonry
        items={items}
        columnWidth={240}
        gap={12}
        radius={12}
        animateFrom="bottom"
        hoverEffect="zoom"
        captions="hover"
        lightbox
        draggable
      />
    </section>
  );
}

const gallery = createRoot(document.getElementById('portfolio-gallery'));
let sourceButton;

function closeGallery() {
  gallery.render(null);
  sourceButton?.focus();
  sourceButton = undefined;
}

function openGallery(selected, items) {
  sourceButton = document.activeElement;
  gallery.render(<Gallery key={selected.id} items={[selected, ...items.filter((photo) => photo !== selected)]} onClose={closeGallery} />);
}

const filters = document.querySelector('.filters');
const filterButtons = [...filters.querySelectorAll('button')];
const galleryStatus = document.getElementById('gallery-status');

filters.hidden = false;
filters.addEventListener('click', (event) => {
  const button = event.target.closest('[data-filter]');
  if (!button) return;

  if (sourceButton) {
    gallery.render(null);
    sourceButton = undefined;
  }
  const category = button.dataset.filter;
  for (const filter of filterButtons) filter.setAttribute('aria-pressed', String(filter === button));
  for (const card of cards) card.hidden = category !== 'todos' && card.dataset.category !== category;
  const count = cards.filter((card) => !card.hidden).length;
  galleryStatus.textContent = count === 1 ? '1 trabalho exibido.' : `${count} trabalhos exibidos.`;
});

cards.forEach((card, index) => {
  card.querySelector('a').addEventListener('click', (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    openGallery(photographs[index], photographs.filter((_, photoIndex) => !cards[photoIndex].hidden));
  });
});

createRoot(document.getElementById('site-navigation')).render(<Navigation />);
createRoot(document.getElementById('hero-warp')).render(
  <WarpText
    text="Bend the moment"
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
