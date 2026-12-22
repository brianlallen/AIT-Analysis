type SiteHeaderProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  meta?: string;
};

export function SiteHeader({ eyebrow, title, subtitle, meta }: SiteHeaderProps) {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <div className="brand-copy">
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
        </div>
        <p className="header-subtitle">{subtitle}</p>
        {meta ? <p className="header-meta">{meta}</p> : null}
        <p className="header-updated">Last updated December 22, 2026</p>
      </div>
    </header>
  );
}
