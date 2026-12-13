import { useLayoutEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { Plus } from 'lucide-react';
import { useI18n } from '../i18n';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { gsap, motion, ScrollTrigger } from '../lib/motion';
import { products, sectors, type Product, type SectorId } from '../content/products';
import SectionHeader from './ui/SectionHeader';
import './Products.css';

type Filter = 'all' | SectorId;

/** Nombre de produits visibles avant « Voir tous les produits » (la carte suivante est ce bouton). */
const INITIAL_COUNT = 5;

export default function Products() {
  const { t } = useI18n();
  const [filter, setFilter] = useState<Filter>('all');
  const [expanded, setExpanded] = useState(false);
  const gridRef = useScrollReveal<HTMLDivElement>({ items: '.product', refreshKey: filter, stagger: 0.06 });

  const visible = filter === 'all' ? products : products.filter((p) => p.sector === filter);
  const filters: Filter[] = ['all', ...sectors];

  // Les produits dont le client a listé les fonctions sont plus riches : ils passent en tête,
  // sur une grille à deux colonnes, pour ne pas étirer leurs voisins plus courts.
  const hasModules = (p: Product) => Boolean(t.products.items[p.id].modules);
  const ordered = [...visible.filter(hasModules), ...visible.filter((p) => !hasModules(p))];

  // Au-delà de INITIAL_COUNT + 1 produits, la liste se replie : INITIAL_COUNT cartes, puis la carte « Voir tout ».
  // Avec un seul produit de plus, replier ne ferait rien gagner : on affiche tout.
  const collapsible = ordered.length > INITIAL_COUNT + 1;
  const folded = collapsible && !expanded;
  const shown = folded ? ordered.slice(0, INITIAL_COUNT) : ordered;
  const featured = shown.filter(hasModules);
  const others = shown.filter((p) => !hasModules(p));

  const selectFilter = (f: Filter) => {
    setFilter(f);
    setExpanded(false);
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
  }, [filter, expanded]);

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
    const { id, sector, Icon } = product;
    const item = t.products.items[id];
    // Cartes qui n'étaient pas visibles avant le dépliage : ce sont elles qui entrent en cascade.
    const revealed = expanded && ordered.indexOf(product) >= INITIAL_COUNT;
    return (
      <li key={id} data-extra={revealed ? '' : undefined}>
        <article className="product">
          <header className="product__head">
            <span className="product__icon" aria-hidden="true">
              <Icon size={24} />
            </span>
            <span className="product__sector t-small">{t.products.sectors[sector]}</span>
          </header>
          <h3 className="t-h2 product__name">{item.name}</h3>
          <p className="muted">{item.summary}</p>
          {item.modules && (
            <div className="product__modules">
              <p className="product__modules-label t-small">{t.products.modulesLabel}</p>
              <ul>
                {item.modules.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </div>
          )}
        </article>
      </li>
    );
  };

  return (
    <section id="products" className="section section--ivory" aria-labelledby="products-title">
      <div className="container">
        <SectionHeader
          id="products-title"
          eyebrow={t.products.eyebrow}
          title={t.products.title}
          subtitle={t.products.subtitle}
        />

        <div className="chips" role="group" aria-label={t.products.filterLabel}>
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              className="chip"
              aria-pressed={filter === f}
              onClick={() => selectFilter(f)}
            >
              {f === 'all' ? t.products.all : t.products.sectors[f]}
            </button>
          ))}
        </div>

        <div ref={gridRef} id="products-grid" className="products-wrap">
          {featured.length > 0 && <ul className="products products--featured">{featured.map(renderCard)}</ul>}
          {(others.length > 0 || folded) && (
            <ul className="products">
              {others.map(renderCard)}
              {folded && (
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

        {collapsible && expanded && (
          <div className="products-collapse">
            <button
              type="button"
              className="btn btn--secondary"
              aria-expanded="true"
              aria-controls="products-grid"
              onClick={collapse}
            >
              {t.products.showLess}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
