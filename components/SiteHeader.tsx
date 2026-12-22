import { SiteNav } from "@/components/SiteNav";

type SiteHeaderProps = {
  current: "directory" | "comparison";
  eyebrow: string;
  title: string;
  subtitle: string;
  meta?: string;
};

export function SiteHeader({ current, eyebrow, title, subtitle, meta }: SiteHeaderProps) {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <div className="brand-row">
          <div className="brand-copy">
            <p className="eyebrow">{eyebrow}</p>
            <h1>{title}</h1>
          </div>
          <SiteNav current={current} />
        </div>
        <p className="header-subtitle">{subtitle}</p>
        {meta ? <p className="header-meta">{meta}</p> : null}
      </div>
    </header>
  );
}
