type Site = readonly [label: string, href: string] | { label: string; href: string };

function siteLabel(site: Site) {
  return Array.isArray(site) ? site[0] : (site as { label: string; href: string }).label;
}

function siteHref(site: Site) {
  return Array.isArray(site) ? site[1] : (site as { label: string; href: string }).href;
}

export function SiteLinks({ sites, newTab = true }: { sites: readonly Site[]; newTab?: boolean }) {
  return (
    <>
      {sites.map((site, index) => {
        const href = siteHref(site);
        const label = siteLabel(site);
        return (
          <span key={`${href}-${label}`}>
            {index > 0 ? " · " : null}
            {href ? (
              <a href={href} {...(newTab ? { target: "_blank", rel: "noopener" } : {})}>
                {label}
              </a>
            ) : (
              label
            )}
          </span>
        );
      })}
    </>
  );
}
