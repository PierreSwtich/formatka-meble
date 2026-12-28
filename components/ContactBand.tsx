import Link from "next/link";
import { FIRMA } from "@/content/firma";

export function ContactBand() {
  return (
    <section className="band" aria-labelledby="band-h">
      <div className="container band__in">
        <h2 id="band-h">Masz pytanie? Zadzwoń albo napisz</h2>
        <div className="band__tel">{FIRMA.telefony.map((t) => <a key={t.href} href={t.href} className="num">{t.label}</a>)}</div>
        <div className="band__more"><p>Biuro w Sierpcu, {FIRMA.adres}. Odbieramy {FIRMA.godziny}.</p><Link className="btn btn--light" href="/kontakt/">Napisz do nas</Link></div>
      </div>
    </section>
  );
}
