import { useSectionHeadReveal } from '../../hooks/useSectionHeadReveal';

interface SectionHeaderProps {
  id?: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
}

export default function SectionHeader({ id, eyebrow, title, subtitle }: SectionHeaderProps) {
  const ref = useSectionHeadReveal<HTMLDivElement>();

  return (
    <div ref={ref} className="section-head">
      <span className="eyebrow">{eyebrow}</span>
      <h2 id={id} className="t-h1">
        {title}
      </h2>
      {subtitle && <p className="muted">{subtitle}</p>}
    </div>
  );
}
