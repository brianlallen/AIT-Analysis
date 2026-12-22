"use client";

import { isDirectorySection, SITE_NAV, type SiteNavId } from "@/lib/siteNav";
import { usePlatformNavExpanded } from "@/lib/platformNavCollapse";
import { FOCUS_PLATFORMS } from "@/lib/platformCatalog";

type SiteNavProps = {
  current: SiteNavId;
};

export function SiteNav({ current }: SiteNavProps) {
  const { expanded, toggle, expand } = usePlatformNavExpanded();

  return (
    <nav className="site-nav" aria-label="Site pages">
      {SITE_NAV.map((item) => {
        const children = item.children ?? [];
        const parentCurrent = current === item.id;
        const groupActive = item.id === "directory" && isDirectorySection(current);
        return (
          <div className="site-nav-group" key={item.id}>
            <div
              className={[
                "site-nav-parent",
                children.length > 0 ? "has-toggle" : "",
                parentCurrent ? "is-current" : "",
                !parentCurrent && groupActive ? "is-parent" : "",
              ].filter(Boolean).join(" ")}
            >
              <a
                href={item.href}
                aria-current={parentCurrent ? "page" : undefined}
                className={!parentCurrent && groupActive ? "is-parent" : undefined}
                onClick={(e) => {
                  if (children.length > 0 && parentCurrent) {
                    e.preventDefault();
                    toggle();
                  }
                }}
              >
                {item.label}
              </a>
              {children.length > 0 ? (
                <button
                  type="button"
                  className="site-nav-toggle"
                  aria-expanded={expanded}
                  aria-controls="site-nav-platforms"
                  aria-label={expanded ? "Collapse platform list" : "Expand platform list"}
                  onClick={toggle}
                >
                  <span className="site-nav-chevron" aria-hidden="true" />
                </button>
              ) : null}
            </div>
            {children.length > 0 && expanded ? (
              <div className="site-nav-sub" id="site-nav-platforms">
                {children.filter((c) => FOCUS_PLATFORMS.has(c.id)).map((child) => (
                  <a
                    key={child.href}
                    href={child.href}
                    className="focus-platform"
                    aria-current={child.id === current ? "page" : undefined}
                  >
                    {child.label}
                  </a>
                ))}
                <div className="site-nav-divider" />
                {children.filter((c) => !FOCUS_PLATFORMS.has(c.id)).map((child) => (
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
