import type { Metadata } from "next";
import Link from "next/link";
import { Crumbs } from "@/components/Ld";
import { Rezerwacja } from "@/components/Rezerwacja";
import { PODPIS, Wiz } from "@/components/Wiz";
import { FIRMA } from "@/content/firma";
import { INTEGRACJE } from "@/content/integracje";
import { ZASADY as z } from "@/content/zasady";

const KALENDARZ = INTEGRACJE.kalendarz.dostawca !== "brak" && !!INTEGRACJE.kalendarz.adres;
export const metadata: Metadata = { title: { absolute: "Umów pomiar lub rozmowę | Formatka Meble, Sierpc" }, description: "Wybierz dni i pory, które Ci pasują. Pomiar u Ciebie, rozmowa telefoniczna albo wideo. " + (KALENDARZ ? "Wolne terminy widać od razu." : "Potwierdzamy termin telefonicznie."), alternates: { canonical: "/umow-pomiar/" } };

export default function Pomiar() {
  return (
    <div className="container page">
      <Crumbs items={[["/umow-pomiar/", "Umów pomiar"]]} />
      <div className="contact">
        <div>
          <div className="page__head"><h1>Umów pomiar albo rozmowę</h1><p className="lead">{KALENDARZ ? "Wybierz wolny termin w kalendarzu. Potwierdzenie przyjdzie na Twój adres e-mail." : "Wskaż kilka pasujących terminów, a my oddzwonimy z konkretną godziną."}</p></div>
          <div className="contact__info">
            <p>Pomiar jest bezpłatny do {z.pomiarKm} km drogi od Sierpca. Dalej koszt dojazdu podajemy wcześniej. <Link href="/obszar-dzialania/">Sprawdź swoją miejscowość</Link></p>
            <p>Dokładnie mierzymy po tynkach i wylewkach. Jeśli jesteś przed nimi, zacznij od rozmowy.</p>
            <p>Szybciej będzie telefonicznie: <a href={FIRMA.telefony[0].href}>{FIRMA.telefony[0].label}</a></p>
            <div className="tylko-duze"><Wiz n="pomiar" alt="Pusty pokój z rozłożoną miarką przy ścianie i kartką na podłodze" />
            <p className="note">{PODPIS}</p></div>
          </div>
        </div>
        <Rezerwacja />
      </div>
    </div>
  );
}
