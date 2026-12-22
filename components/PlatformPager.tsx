import { platformHref, platformNeighbors } from "@/lib/platformCatalog";

export function PlatformPager({ id }: { id: string }) {
  const neighbors = platformNeighbors(id);
  if (!neighbors) return null;
  return (
    <nav className="platform-pager" aria-label="Platform pages">
      <span>
        {neighbors.previous ? (
          <a href={platformHref(neighbors.previous.id)}>← Previous: {neighbors.previous.label}</a>
        ) : null}
      </span>
      <span className="platform-pager-count">
        {neighbors.index} of {neighbors.total}
      </span>
      <span className="platform-pager-next">
        {neighbors.next ? <a href={platformHref(neighbors.next.id)}>Next: {neighbors.next.label} →</a> : null}
      </span>
    </nav>
  );
}
