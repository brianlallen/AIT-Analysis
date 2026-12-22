type TocItem = {
  href: string;
  label: string;
};

export function Toc({ items }: { items: readonly TocItem[] }) {
  return (
    <nav className="toc" aria-label="Contents">
      <ol>
        {items.map((item) => (
          <li key={item.href}>
            <a href={item.href}>{item.label}</a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
