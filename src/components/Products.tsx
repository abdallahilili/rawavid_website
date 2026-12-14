import { useLayoutEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { ChevronDown, Plus } from 'lucide-react';
import { useI18n } from '../i18n';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { useCompactDock } from '../hooks/useCompactDock';
import { gsap, motion, ScrollTrigger } from '../lib/motion';
import { products, sectors, type Product, type ProductId, type SectorId } from '../content/products';
import SectionHeader from './ui/SectionHeader';
import './Products.css';

type Filter = 'all' | SectorId;

/** Nombre de produits visibles avant « Voir tous les produits » (la carte suivante est ce bouton). */
const INITIAL_COUNT = 6;
/** Sur mobile : nombre de produits avant le bouton « Voir plus ». */
const MOBILE_COUNT = 4;
/** Version compacte ; même seuil que dans Products.css. */
const MOBILE = '(max-width: 767px)';

export default function Products() {
  const { t } = useI18n();
  const [filter, setFilter] = useState<Filter>('all');
  const [expanded, setExpanded] = useState(false);
  const [openId, setOpenId] = useState<ProductId | null>(null);
  const mobile = useMediaQuery(MOBILE);
  const chipsRef = useRef<HTMLDivElement>(null);
  const sectionRef = useCompactDock<HTMLElement>('is-products-docked');
  const gridRef = useScrollReveal<HTMLDivElement>({
    items: '.products > li:not([hidden]) > .product',
    refreshKey: filter,
    stagger: mobile ? 0.04 : 0.06,
    y: mobile ? 12 : 24,
  });
  const count = mobile ? MOBILE_COUNT : INITIAL_COUNT;

  const visible = filter === 'all' ? products : products.filter((p) => p.sector === filter);
  const filters: Filter[] = ['all', ...sectors];

  // Les produits dont le client a listé les fonctions sont plus riches : ils passent en tête,
  // sur une grille à deux colonnes, pour ne pas étirer leurs voisins plus courts.
  const hasModules = (p: Product) => Boolean(t.products.items[p.id].modules);
  const ordered = [...visible.filter(hasModules), ...visible.filter((p) => !hasModules(p))];

  // Au-delà de INITIAL_COUNT + 1 produits, la liste se replie : INITIAL_COUNT cartes, puis la carte « Voir tout ».
  // Avec un seul produit de plus, replier ne ferait rien gagner : on affiche tout.
  // Sur mobile : MOBILE_COUNT cartes, puis un simple bouton sous la liste.
  const collapsible = ordered.length > (mobile ? MOBILE_COUNT : INITIAL_COUNT + 1);
  const folded = collapsible && !expanded;
  // Les produits repliés restent dans la page, seulement masqués : les moteurs de recherche les lisent tous.
  const isHidden = (p: Product) => folded && ordered.indexOf(p) >= count;
  const featured = ordered.filter(hasModules);
  const others = ordered.filter((p) => !hasModules(p));

  /** Ordonnée du bas de la ligne de filtres lorsqu'elle est collée sous l'en-tête. */
  const stuckBottom = () => {
    const chips = chipsRef.current;
    return chips ? parseFloat(getComputedStyle(chips).top) + chips.offsetHeight : 0;
  };

  const selectFilter = (f: Filter, chip: HTMLElement) => {
    // Lu avant le rendu : la page peut déjà bouger pendant que la liste change de hauteur.
    const top = gridRef.current?.getBoundingClientRect().top;
    const inList = top !== undefined && top < stuckBottom();
    flushSync(() => {
      setFilter(f);
      setExpanded(false);
      setOpenId(null);
    });
    const strip = chip.parentElement;
    const grid = gridRef.current;
    if (!mobile || !strip || !grid) return;
    // Filtre choisi en cours de liste : on revient au début de la nouvelle liste, sous les filtres.
    if (inList) window.scrollBy({ top: grid.getBoundingClientRect().top - stuckBottom(), behavior: 'instant' });
    // La pastille choisie est ramenée au milieu de la ligne (les rectangles valent dans les deux sens de lecture).
    const box = chip.getBoundingClientRect();
    const frame = strip.getBoundingClientRect();
    strip.scrollBy({ left: box.left + box.width / 2 - (frame.left + frame.width / 2), behavior: 'smooth' });
  };

  // Ouvrir une fiche en referme une autre : si celle du dessus raccourcit, la fiche ouverte reste visible, sous les
  // filtres collés (mobile) ou sous l'en-tête.
  const keepInView = (card: HTMLElement | null) => {
    const headerH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 80;
    const hidden = card ? card.getBoundingClientRect().top - (mobile ? stuckBottom() : headerH) : 0;
    if (hidden < 0) window.scrollBy({ top: hidden, behavior: 'smooth' });
    ScrollTrigger.refresh();
  };

  // La page raccourcit : on rend d'abord la liste repliée, puis on remonte en haut de la section d'un coup
  // (un défilement animé serait interrompu par le raccourcissement de la page).
  const collapse = () => {
    flushSync(() => setExpanded(false));
    document.getElementById('products')?.scrollIntoView({ block: 'start', behavior: 'instant' });
  };

  // Déplier ou replier change la hauteur de la page : les ScrollTrigger des sections suivantes (et le filtre,
  // qui change aussi le nombre de cartes) doivent être recalculés une fois la nouvelle mise en page peinte.
  useLayoutEffect(() => {
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [filter, expanded, mobile]);

  // Les cartes révélées par « Voir tous les produits » entrent en cascade (les premières sont déjà là).
  useLayoutEffect(() => {
    const root = gridRef.current;
    if (!root || !expanded) return;
    return motion(root, () => {
      const extra = root.querySelectorAll('[data-extra]');
      if (extra.length === 0) return;
      gsap.from(extra, {
        opacity: 0,
        y: 24,
        duration: 0.7,
        ease: 'power3.out',
        stagger: 0.06,
        clearProps: 'opacity,transform',
      });
    });
  }, [expanded, gridRef]);

  const renderCard = (product: Product) => {
    const { id, sector, image } = product;
    const item = t.products.items[id];
    // Cartes qui n'étaient pas visibles avant le dépliage : ce sont elles qui entrent en cascade.
    const revealed = expanded && ordered.indexOf(product) >= count;
    const open = openId === id;
    const panelId = `product-${id}-modules`;
    const modules = item.modules && (
      <div className="product__modules">
        <p className="product__modules-label t-small">{t.products.modulesLabel}</p>
        <ul>
          {item.modules.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
      </div>
    );
    const picture = image && (
      <img src={image.src} width={image.width} height={image.height} alt={item.name} loading="lazy" decoding="async" />
    );
    return (
      <li key={id} hidden={isHidden(product)} data-extra={revealed ? '' : undefined}>
        <article className={open ? 'product is-open' : 'product'}>
          {/* Grand écran : la capture en tête de fiche. */}
          {!mobile && <div className="product__shot">{picture}</div>}
          <header className="product__head">
            {/* Mobile : la capture, en vignette, à côté du nom. */}
            {mobile && <span className="product__thumb">{picture}</span>}
            <h3 className="t-h2 product__name">{item.name}</h3>
            <span className="product__sector t-small">{t.products.sectors[sector]}</span>
          </header>
          <p className="muted product__summary">{item.summary}</p>
          {modules && (
            <>
              <button
                type="button"
                className="product__toggle"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenId(open ? null : id)}
              >
                {t.products.details}
                <ChevronDown size={16} aria-hidden="true" />
              </button>
              <div
                id={panelId}
                className="product__panel"
                onTransitionEnd={(e) => {
                  if (e.propertyName !== 'grid-template-rows') return;
                  // La page a changé de hauteur : les animations des sections suivantes sont recalculées.
                  if (open) keepInView(e.currentTarget.closest('article'));
                  else ScrollTrigger.refresh();
                }}
              >
                <div>{modules}</div>
              </div>
            </>
          )}
        </article>
      </li>
    );
  };

  return (
    <section ref={sectionRef} id="products" className="section section--ivory" aria-labelledby="products-title">
      <div className="container">
        <SectionHeader
          id="products-title"
          eyebrow={t.products.eyebrow}
          title={t.products.title}
          subtitle={t.products.subtitle}
        />

        <div ref={chipsRef} className="chips" role="group" aria-label={t.products.filterLabel}>
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              className="chip"
              aria-pressed={filter === f}
              onClick={(e) => selectFilter(f, e.currentTarget)}
            >
              {f === 'all' ? t.products.all : t.products.sectors[f]}
              <span className="chip__count">
                {f === 'all' ? products.length : products.filter((p) => p.sector === f).length}
              </span>
            </button>
          ))}
        </div>

        <div ref={gridRef} id="products-grid" className="products-wrap">
          {featured.length > 0 && (
            <ul className="products products--featured" hidden={featured.every(isHidden)}>
              {featured.map(renderCard)}
            </ul>
          )}
          {(others.length > 0 || (folded && !mobile)) && (
            <ul className="products" hidden={others.every(isHidden) && !(folded && !mobile)}>
              {others.map(renderCard)}
              {folded && !mobile && (
                <li>
                  <button
                    type="button"
                    className="product product--more"
                    aria-expanded="false"
                    aria-controls="products-grid"
                    onClick={() => setExpanded(true)}
                  >
                    <span className="product__icon" aria-hidden="true">
                      <Plus size={24} />
                    </span>
                    <span className="t-h2 product__name">{t.products.showAll}</span>
                  </button>
                </li>
              )}
            </ul>
          )}
        </div>

        {collapsible && (expanded || mobile) && (
          <div className="products-collapse">
            <button
              type="button"
              className="btn btn--secondary"
              aria-expanded={expanded}
              aria-controls="products-grid"
              onClick={expanded ? collapse : () => setExpanded(true)}
            >
              {expanded ? t.products.showLess : t.products.showMore}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
