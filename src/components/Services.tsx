import { useRef, type KeyboardEvent, type PointerEvent } from 'react';
import {
  BrainCircuit,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Cloud,
  Globe,
  GraduationCap,
  LifeBuoy,
  Smartphone,
  type LucideIcon,
} from 'lucide-react';
import { useI18n } from '../i18n';
import { useScrollCarousel } from '../hooks/useScrollCarousel';
import SectionHeader from './ui/SectionHeader';
import './Services.css';

/** Icônes dans le même ordre que `t.services.items`. */
const icons: readonly LucideIcon[] = [Globe, Smartphone, ClipboardList, Cloud, LifeBuoy, BrainCircuit, GraduationCap];

/** Glissement horizontal minimal, en px, pour changer de fiche. */
const SWIPE_MIN = 40;

export default function Services() {
  const { t, isRTL } = useI18n();
  const items = t.services.items;
  const { stageRef, index, goTo } = useScrollCarousel(items.length);
  const swipeStart = useRef<number | null>(null);

  // « Suivant » est à droite en LTR, à gauche en arabe.
  const forward = isRTL ? -1 : 1;

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    goTo(index + (e.key === 'ArrowRight' ? forward : -forward));
  };

  const onPointerUp = (e: PointerEvent) => {
    if (swipeStart.current === null) return;
    const dx = e.clientX - swipeStart.current;
    swipeStart.current = null;
    if (Math.abs(dx) >= SWIPE_MIN) goTo(index + (dx < 0 ? forward : -forward));
  };

  return (
    <section id="services" className="section--navy on-navy" aria-labelledby="services-title">
      <div ref={stageRef} className="services-stage">
        <div className="container">
          <SectionHeader
            id="services-title"
            eyebrow={t.services.eyebrow}
            title={t.services.title}
            subtitle={t.services.subtitle}
          />
        </div>

        <div className="carousel" role="group" aria-labelledby="services-title" onKeyDown={onKeyDown}>
          <div
            className="carousel__viewport"
            onPointerDown={(e) => (swipeStart.current = e.clientX)}
            onPointerUp={onPointerUp}
            onPointerCancel={() => (swipeStart.current = null)}
          >
            <div className="carousel__track">
              {items.map((item, i) => {
                const Icon = icons[i];
                return (
                  // Clé par position : les fiches ne sont pas recréées au changement de langue et gardent leur place.
                  <div
                    key={i}
                    className={i === index ? 'carousel__slide is-active' : 'carousel__slide'}
                    role="group"
                    aria-label={`${i + 1} / ${items.length}`}
                  >
                    <article className="service">
                      <Icon size={28} aria-hidden="true" />
                      <h3 className="t-h2 service__title">{item.title}</h3>
                      <p className="muted">{item.description}</p>
                    </article>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="carousel__controls">
            <button
              type="button"
              className="carousel__btn"
              aria-label={t.a11y.previous}
              disabled={index === 0}
              onClick={() => goTo(index - 1)}
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <div className="carousel__dots">
              {items.map((item, i) => (
                <button
                  key={i}
                  type="button"
                  className="carousel__dot"
                  aria-label={item.title}
                  aria-current={i === index}
                  onClick={() => goTo(i)}
                />
              ))}
            </div>
            <button
              type="button"
              className="carousel__btn"
              aria-label={t.a11y.next}
              disabled={index === items.length - 1}
              onClick={() => goTo(index + 1)}
            >
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </div>
          <p className="carousel__counter t-small" dir="ltr">
            {index + 1} / {items.length}
          </p>
        </div>
      </div>
    </section>
  );
}
