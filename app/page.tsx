import Link from "next/link";
import { Elevation } from "@/components/Elevation";
import { FaqList } from "@/components/FaqList";
import { HeroWall } from "@/components/HeroWall";
import { ContactBand } from "@/components/ContactBand";
import { FAQ } from "@/content/faq";
import { USLUGI } from "@/content/oferta";
import { OCENA, OPINIE } from "@/content/opinie";
import { template } from "@/lib/projekt/templates";

const ETAPY = [
  ["Pomysł", "Projektujesz sam albo opisujesz, czego potrzebujesz."],
  ["Zamówienie", "Rozmawiamy, mierzymy i wyceniamy."],
  ["Projekt", "Dopracowujemy szczegóły, Ty akceptujesz."],
  ["Realizacja", "Do 8 tygodni od umowy i akceptacji projektu."],
  ["Montaż", "Przywozimy i składamy u Ciebie."],
];

export default function Home() {
  return (
    <>
      <HeroWall />

      <section className="container section rooms" aria-labelledby="rooms-h">
        <h2 id="rooms-h">Co dla Ciebie zrobimy</h2>
        <ul className="rooms__grid">
          {USLUGI.map((u) => (
            <li key={u.slug}>
              <Link href={`/oferta/${u.slug}/`}>
                <span className="photo"><img src={`/img/${u.foto}.webp`} width={660} height={440} alt={u.alt} loading="lazy" /></span>
                <b>{u.skrot}</b>
              </Link>
            </li>
          ))}
        </ul>
        <p className="note">Zdjęcia poglądowe.</p>
      </section>

      <section className="studio" aria-labelledby="studio-h">
        <div className="container studio__in">
          <div className="studio__head">
            <h2 id="studio-h">Zaprojektuj swoje wnętrze, my je wycenimy</h2>
            <p className="lead">Podaj wymiary ściany, a szafki ułożą się same. Zmieniasz je w 3D i wysyłasz do nas.</p>
          </div>
          <div className="studio__draw"><Elevation design={template("kuchnia", { w: 4200, h: 2600, d: 3000 })} dims label="Rysunek kuchni o szerokości 420 cm z wymiarami szafek" /></div>
          <ul className="ways">
            <li><Link href="/projektuj/"><b>Projektuję od zera</b><span>Wybierz pomieszczenie i wpisz wymiary.</span></Link></li>
            <li><Link href="/projektuj/?start=plik"><b>Mam gotowy projekt</b><span>Wyślij plik, zdjęcie lub rysunek do wyceny albo poprawy.</span></Link></li>
            <li><Link href="/kontakt/"><b>Wolę, żeby zrobił to projektant</b><span>Opisz potrzeby, a my przygotujemy szkic.</span></Link></li>
          </ul>
        </div>
      </section>

      <section className="container section process" aria-labelledby="process-h">
        <div className="process__side">
          <h2 id="process-h">Od pomysłu do montażu</h2>
          <p className="lead">Robimy meble od ponad 20 lat. Pomiar, projekt, wycena i montaż są po naszej stronie.</p>
          <span className="photo"><img src="/img/warsztat.webp" width={660} height={440} alt="Warsztat stolarski z frezarką i rozmawiającymi osobami w tle" loading="lazy" /></span>
        </div>
        <ol className="process__list">{ETAPY.map(([a, b]) => <li key={a}><b>{a}</b><span>{b}</span></li>)}</ol>
      </section>

      <section className="container section voices" aria-labelledby="voices-h">
        <div className="voices__score"><h2 id="voices-h"><span className="big num">{OCENA.srednia}</span> na 5 w Google</h2><p>Średnia z {OCENA.liczba} opinii, stan na {OCENA.stan}.</p><Link className="link" href="/portfolio/">Przeczytaj opinie</Link></div>
        <div className="voices__list">
          {OPINIE.slice(0, 2).map((o) => <figure key={o.kto}><blockquote>{o.tekst}</blockquote><figcaption>{o.kto}</figcaption></figure>)}
        </div>
      </section>

      <section className="container section faq-teaser" aria-labelledby="faq-h">
        <h2 id="faq-h">Zanim zapytasz</h2>
        <div><FaqList items={[FAQ[0].pytania[0], FAQ[0].pytania[1], FAQ[1].pytania[0], FAQ[2].pytania[1]]} /><Link className="link" href="/faq/">Wszystkie pytania</Link></div>
      </section>

      <ContactBand />
    </>
  );
}
