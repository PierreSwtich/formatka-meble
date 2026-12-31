import Link from "next/link";
import { FIRMA } from "@/content/firma";

export function ContactBand() {
  return (
    <section className="band" aria-labelledby="band-h">
      <div className="container band__in">
        <div>
          <h2 id="band-h">Wolisz po prostu zadzwonić?</h2>
          <p>Biuro w Sierpcu, {FIRMA.adres}. Odbieramy {FIRMA.godziny}.</p>
          <div className="actions"><Link className="btn btn--light" href="/umow-pomiar/">Umów pomiar</Link><Link className="btn btn--ghost" href="/kontakt/">Napisz do nas</Link></div>
        </div>
        <div className="band__tel">{FIRMA.telefony.map((t) => <a key={t.href} href={t.href}>{t.label}</a>)}</div>
      </div>
    </section>
  );
}
