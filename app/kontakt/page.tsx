import type { Metadata } from "next";
import Link from "next/link";
import { QuoteForm } from "@/components/QuoteForm";
import { FIRMA } from "@/content/firma";
import { OBSZAR } from "@/content/zasady";

export const metadata: Metadata = { title: { absolute: "Kontakt: Formatka Meble, Sierpc, ul. Kościuszki 8" }, description: `Formatka Meble, ul. ${FIRMA.adres}, Sierpc. Zadzwoń: ${FIRMA.telefony[0].label} albo wyślij wymiary i zdjęcia. Poniedziałek–piątek, 7:00–17:00.`, alternates: { canonical: "/kontakt/" } };

export default function Kontakt() {
  return (
    <div className="container page contact">
      <div>
        <div className="page__head"><h1>Porozmawiajmy o Twoich meblach</h1></div>
        <div className="contact__info">
          <div className="contact__tel">{FIRMA.telefony.map((t) => <a key={t.href} href={t.href} className="num">{t.label}</a>)}</div>
          <p><a href={`mailto:${FIRMA.email}`}>{FIRMA.email}</a></p>
          <p>{FIRMA.adres}<br />{FIRMA.miasto}<br /><a href={FIRMA.mapa}>Pokaż na mapie</a></p>
          <p>Biuro: {FIRMA.godziny}<br />W sobotę i niedzielę nieczynne</p>
          <p>Dojeżdżamy: {OBSZAR.join(", ")} i okolice. <Link href="/zasady/">Zasady współpracy</Link></p>
          <p>Chcesz najpierw znać cenę? <Link href="/wycena/">Policz ją dla swojej ściany</Link>. Wolisz spotkanie? <Link href="/umow-pomiar/">Umów pomiar</Link>.</p>
        </div>
      </div>
      <QuoteForm />
    </div>
  );
}
