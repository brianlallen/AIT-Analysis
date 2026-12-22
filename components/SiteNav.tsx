import { SITE_NAV, type SiteNavId } from "@/lib/siteNav";

type SiteNavProps = {
  current: SiteNavId;
};

export function SiteNav({ current }: SiteNavProps) {
  return (
    <nav className="site-nav" aria-label="Site pages">
      {SITE_NAV.map((item) => {
        const children = item.children ?? [];
        return (
          <div className="site-nav-group" key={item.id}>
            <a href={item.href} aria-current={current === item.id ? "page" : undefined}>
              {item.label}
            </a>
            {children.length > 0 ? (
              <div className="site-nav-sub">
                {children.map((child) => (
                  <a key={child.href} href={child.href}>
                    {child.label}
                  </a>
                ))}
              </div>
            ) : null}
          </div>
        );
      })}
    </nav>
  );
}
