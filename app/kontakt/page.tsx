import type { Metadata } from "next";
import Link from "next/link";
import { QuoteForm } from "@/components/QuoteForm";
import { FIRMA } from "@/content/firma";
import { OBSZAR } from "@/content/zasady";

export const metadata: Metadata = { title: "Kontakt i wycena", description: `Formatka Meble, ${FIRMA.adres}, ${FIRMA.miasto}. Zadzwoń: ${FIRMA.telefony[0].label} albo wyślij zapytanie ze zdjęciami.`, alternates: { canonical: "/kontakt/" } };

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
          <p>Wiesz już, jak ma wyglądać? <Link href="/projektuj/">Zaprojektuj wnętrze</Link>, a projekt sam dołączy się do zapytania.</p>
        </div>
      </div>
      <QuoteForm />
    </div>
  );
}
