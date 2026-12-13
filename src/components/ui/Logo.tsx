import './Logo.css';

interface LogoProps {
  /** `horizontal` : symbole + nom (guide, variante principale). `mark` : symbole seul. */
  variant?: 'horizontal' | 'mark';
  /** `light` sur fonds clairs, `reversed` sur navy. */
  tone?: 'light' | 'reversed';
}

/**
 * Logo de Rawafid selon le guide : symbole à droite, séparateur sable, puis le nom.
 * Le bloc est toujours en RTL, quelle que soit la langue de la page : c'est la signature de la marque.
 */
export default function Logo({ variant = 'horizontal', tone = 'light' }: LogoProps) {
  const mark = tone === 'reversed' ? '/brand/rawafid-mark-reversed.svg' : '/brand/rawafid-mark.svg';

  return (
    <span
      className={`logo logo--${tone} logo--${variant}`}
      dir="rtl"
      role="img"
      aria-label="روافد للخدمات الرقمية — Rawafid Digital Services"
    >
      <img className="logo__mark" src={mark} alt="" width={52} height={52} />
      {variant === 'horizontal' && (
        <>
          <span className="logo__divider" aria-hidden="true" />
          <span className="logo__text" aria-hidden="true">
            <span className="logo__name">روافد</span>
            <span className="logo__sub">للخدمات الرقمية</span>
            <span className="logo__latin" dir="ltr">
              RAWAFID DIGITAL SERVICES
            </span>
          </span>
        </>
      )}
    </span>
  );
}
