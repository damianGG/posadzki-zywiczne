type SectionLink = { href: string; label: string };

export default function ServiceSectionNav({ items }: { items: SectionLink[] }) {
  return (
    <nav aria-label="Na tej stronie" className="service-index">
      <div className="site-shell">
        {items.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
      </div>
    </nav>
  );
}
