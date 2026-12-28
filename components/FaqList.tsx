import Link from "next/link";
import type { Pytanie } from "@/content/faq";

export function FaqList({ items }: { items: Pytanie[] }) {
  return (
    <div className="faq">
      {items.map((p) => (
        <details key={p.q}>
          <summary>{p.q}<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg></summary>
          <div className="faq__a"><p>{p.a}</p>{p.link && <Link className="link" href={p.link.href}>{p.link.label}</Link>}</div>
        </details>
      ))}
    </div>
  );
}
