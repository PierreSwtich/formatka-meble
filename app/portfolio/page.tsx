import type { Metadata } from "next";
import { ContactBand } from "@/components/ContactBand";
import { Crumbs } from "@/components/Ld";
import { FIRMA } from "@/content/firma";
import { OCENA, OPINIE } from "@/content/opinie";
import { REALIZACJE } from "@/content/realizacje";

const MAM = REALIZACJE.length > 0;
export const metadata: Metadata = { title: { absolute: MAM ? "Realizacje i opinie: meble na wymiar | Formatka Meble" : "Opinie klientów: meble na wymiar | Formatka Meble" }, description: `Średnia ${OCENA.srednia} na 5 w Google. Przeczytaj, co mówią klienci, którym zrobiliśmy kuchnie, szafy i zabudowy w Sierpcu, Płocku i okolicach.`, alternates: { canonical: "/portfolio/" } };
const data = (d: string) => d.length === 4 ? d : new Date(d).toLocaleDateString("pl-PL", { month: "long", year: "numeric", timeZone: "UTC" });

export default function Portfolio() {
  return (
    <>
      <div className="container page">
        <Crumbs items={[["/portfolio/", MAM ? "Realizacje i opinie" : "Opinie klientów"]]} />
        <div className="page__head"><h1>{MAM ? "Realizacje i opinie klientów" : "Opinie klientów"}</h1><p className="lead">Średnia {OCENA.srednia} na 5 z {OCENA.liczba} opinii w Google, stan na {OCENA.stan}.</p></div>
        {MAM && (
          <div className="offers">{REALIZACJE.map((r) => (
            <article className="offer" key={r.tytul + r.miasto}><span className="photo"><img src={`/img/realizacje/${r.zdjecia[0]}`} alt={r.alt} loading="lazy" /></span>
              <div><h2>{r.tytul}, {r.miasto}</h2><dl className="formats"><div><dt>Rok</dt><dd>{r.rok}</dd></div><div><dt>Wymiar</dt><dd>{r.wymiar}</dd></div><div><dt>Materiał</dt><dd>{r.material}</dd></div>{r.trudnosc && <div><dt>Trudność</dt><dd>{r.trudnosc}</dd></div>}{r.cena && <div><dt>Cena</dt><dd>{r.cena}</dd></div>}</dl></div></article>
          ))}</div>
        )}
        <div className="reviews">{OPINIE.map((o) => <figure key={o.kto}><blockquote>{o.tekst}</blockquote><figcaption>{o.kto}, {data(o.data)}</figcaption></figure>)}</div>
        <p className="note">Opinie pochodzą z naszej <a href={FIRMA.wizytowka}>wizytówki Google</a>. Nie sprawdzamy, czy ich autorzy byli naszymi klientami.</p>
        {!MAM && (
          <div className="pending"><div><h2>Zdjęcia realizacji są na razie na Facebooku</h2><p>Tutaj pokażemy tylko własne prace, z wymiarami i materiałami. Do tego czasu nie udajemy ich zdjęciami z internetu.</p></div><a className="btn btn--quiet" href={FIRMA.facebook}>Zobacz na Facebooku</a></div>
        )}
      </div>
      <ContactBand />
    </>
  );
}
