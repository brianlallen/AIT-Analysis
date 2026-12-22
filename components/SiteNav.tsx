type SiteNavProps = {
  current: "directory" | "comparison";
};

export function SiteNav({ current }: SiteNavProps) {
  return (
    <nav className="site-nav" aria-label="Site pages">
      <a href="/" aria-current={current === "directory" ? "page" : undefined}>
        US platforms directory
      </a>
      <a href="/comparison" aria-current={current === "comparison" ? "page" : undefined}>
        Five-platform comparison
      </a>
    </nav>
  );
}
