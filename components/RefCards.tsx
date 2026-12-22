type RefCard = {
  href: string;
  title: string;
  meta: string;
};

export function RefCards({ items }: { items: readonly RefCard[] }) {
  return (
    <div className="refs">
      {items.map((item) => (
        <a className="ref" href={item.href} target="_blank" rel="noopener" key={item.href + item.title}>
          <span className="ref-title">{item.title}</span>
          <span className="ref-meta">{item.meta}</span>
        </a>
      ))}
    </div>
  );
}
