import Link from "next/link";
import { FIRMA } from "@/content/firma";

export const Ld = ({ data }: { data: object }) => <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c") }} />;

/** Ścieżka nad nagłówkiem i te same dane dla Google. Ostatni element to bieżąca strona. */
export function Crumbs({ items }: { items: [href: string, label: string][] }) {
  const all: [string, string][] = [["/", "Formatka Meble"], ...items];
  return (
    <nav aria-label="Ścieżka">
      <ol className="crumbs">{all.map(([href, label], i) => <li key={href}>{i < all.length - 1 ? <Link href={href}>{label}</Link> : <span aria-current="page">{label}</span>}</li>)}</ol>
      <Ld data={{ "@type": "BreadcrumbList", itemListElement: all.map(([href, name], i) => ({ "@type": "ListItem", position: i + 1, name, item: FIRMA.url + href })) }} />
    </nav>
  );
}
