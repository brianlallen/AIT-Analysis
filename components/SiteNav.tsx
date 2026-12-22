import { isDirectorySection, SITE_NAV, type SiteNavId } from "@/lib/siteNav";

type SiteNavProps = {
  current: SiteNavId;
};

export function SiteNav({ current }: SiteNavProps) {
  return (
    <nav className="site-nav" aria-label="Site pages">
      {SITE_NAV.map((item) => {
        const children = item.children ?? [];
        const parentCurrent = current === item.id;
        return (
          <div className="site-nav-group" key={item.id}>
            <a
              href={item.href}
              aria-current={parentCurrent ? "page" : undefined}
              className={!parentCurrent && item.id === "directory" && isDirectorySection(current) ? "is-parent" : undefined}
            >
              {item.label}
            </a>
            {children.length > 0 ? (
              <div className="site-nav-sub">
                {children.map((child) => (
                  <a
                    key={child.href}
                    href={child.href}
                    aria-current={child.id === current ? "page" : undefined}
                  >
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
