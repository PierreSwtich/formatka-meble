import type { Metadata } from "next";
import Link from "next/link";
import { ContactBand } from "@/components/ContactBand";
import { FaqList } from "@/components/FaqList";
import { HeroWall } from "@/components/HeroWall";
import { Ld } from "@/components/Ld";
import { Towns } from "@/components/Towns";
import { PODPIS, Wiz } from "@/components/Wiz";
import { QuickBar } from "@/components/wycena/QuickBar";
import { CENNIK, SZYBKA } from "@/content/cennik";
import { FAQ } from "@/content/faq";
import { FIRMA } from "@/content/firma";
import { USLUGI } from "@/content/oferta";
import { OCENA, OPINIE } from "@/content/opinie";
import { INTEGRACJE } from "@/content/integracje";
import { ZASADY as z } from "@/content/zasady";
import { zl } from "@/lib/wycena/cena";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const START = [
  ["/wycena/", "Znam wymiar ściany", "Orientacyjna cena w pół minuty, bez podawania telefonu"],
  ["/projektuj/", "Chcę sam ułożyć szafki", "Edytor 3D w przeglądarce, z ceną i plikami do CAD"],
  ["/projektuj/?start=plik", "Mam gotowy projekt", "PDF, DWG, SKP albo szkic na kartce do wyceny lub poprawy"],
  ["/projektuj/?start=zdjecie", "Mam tylko zdjęcie i pomysł", INTEGRACJE.szkicAi ? "Pierwszy układ szafek na podstawie zdjęcia ściany" : "Projektant obejrzy zdjęcie i odeśle pierwszy układ szafek"],
];
const ETAPY = [
  ["Cena i pomysł", "od razu", "Liczysz widełki, układasz szafki albo opisujesz, czego potrzebujesz."],
  ["Wycena", `do ${z.wycenaDni} dni roboczych`, "Sprawdzamy projekt i odsyłamy wstępną cenę z listą tego, co zawiera."],
  ["Pomiar", "u Ciebie", "Mierzymy ściany, przyłącza i kąty. Wybieramy materiały."],
  ["Umowa i produkcja", `do ${z.terminTygodnie} tygodni`, `Zaczynamy po akceptacji projektu. Zaliczka to ${z.zaliczkaProcent}% ceny.`],
  ["Montaż i odbiór", "na miejscu", "Skręcamy, regulujemy i razem sprawdzamy każdą szufladę."],
];
const trudne = OPINIE.find((o) => o.kto === "Michał Leszek")!, kolekcja = OPINIE.find((o) => o.kto === "Pawel Piotrowski")!, projekt = OPINIE.find((o) => o.kto === "Ewelina Nowicka")!;

export default function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-h">
        <div className="hero__pic">
          <picture>
            <source media="(max-width: 60rem)" srcSet="/img/w/hero-1200.webp" />
            <img src="/img/w/hero-2400.webp" width={2400} height={1350} alt="Wysoka zabudowa kuchenna z burgundowymi frontami i słupkiem w orzechu" fetchPriority="high" />
          </picture>
          <span className="hero__tag">Wizualizacja AI</span>
        </div>
        <div className="container hero__text">
          <h1 id="hero-h">Meble na wymiar z Sierpca</h1>
          <p className="lead">Najpierw poznaj cenę i ułóż szafki. Na pomiar zaprosisz nas, gdy wiesz już, na czym stoisz.</p>
          <div className="actions"><Link className="btn" href="/wycena/">Policz cenę</Link><Link className="btn btn--quiet" href="/projektuj/">Zaprojektuj w 3D</Link><Link className="link" href="/umow-pomiar/">Umów pomiar</Link></div>
        </div>
        <QuickBar />
      </section>

      <section className="container starts" aria-labelledby="start-h">
        <div><h2 id="start-h">Zacznij od tego, co masz</h2><p className="lead">Każda droga kończy się tak samo: wyceną, którą sprawdził człowiek.</p></div>
        <ul className="rows">{START.map(([href, a, b]) => <li key={href}><Link href={href}><b>{a}</b><span>{b}</span><svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6" /></svg></Link></li>)}</ul>
      </section>

      <section className="container section" aria-labelledby="rooms-h">
        <div className="rooms__head"><h2 id="rooms-h">Co robimy</h2><Link className="link" href="/oferta/">Cała oferta</Link></div>
        <ul className="rooms__grid">
          {USLUGI.map((u, i) => (
            <li key={u.slug}><Link href={`/oferta/${u.slug}/`}>
              <Wiz n={u.foto} alt={u.alt} sizes={i ? "(max-width: 60rem) 50vw, 33vw" : "(max-width: 60rem) 100vw, 66vw"} />
              <span className="rooms__cap"><b>{u.skrot}</b>{u.cennik && CENNIK.pokazuj && <span>około {zl(SZYBKA[u.cennik].ceny.podstawowy[0])}–{zl(SZYBKA[u.cennik].ceny.premium[1])} zł za metr</span>}</span>
            </Link></li>
          ))}
        </ul>
        <p className="note">{PODPIS}{CENNIK.pokazuj && !CENNIK.zatwierdzone && ` Kwoty to średnie rynkowe, ${CENNIK.stan}.`}</p>
      </section>

      <HeroWall />

      <section className="container hard" aria-labelledby="hard-h">
        <Wiz n="skos" alt="Szafa docięta do skosu dachu na poddaszu" />
        <div>
          <h2 id="hard-h">Skosy, wnęki i krzywe ściany</h2>
          <p className="lead">Tam, gdzie gotowa szafa zostawia szczelinę, płytę tniemy pod kątem.</p>
          <figure><blockquote>{trudne.tekst}</blockquote><figcaption>{trudne.kto}, opinia z Google</figcaption></figure>
          <Link className="link" href="/poradnik/zabudowa-pod-skosami/">Jak zmierzyć skos</Link>
        </div>
      </section>

      <section className="container section" aria-labelledby="process-h">
        <h2 id="process-h">Od pierwszej ceny do montażu</h2>
        <ol className="axis">{ETAPY.map(([a, t, b]) => <li key={a}><b>{a}</b><small>{t}</small><span>{b}</span></li>)}</ol>
        <Link className="link" href="/zasady/">Wszystkie zasady współpracy</Link>
      </section>

      <section className="container voices" aria-labelledby="voices-h">
        <div className="voices__score"><h2 id="voices-h"><span className="big">{OCENA.srednia}</span> na 5 w Google</h2><p>Średnia z {OCENA.liczba} opinii, stan na {OCENA.stan}.</p><Link className="link" href="/portfolio/">Przeczytaj opinie</Link></div>
        <div className="voices__list">{[projekt, kolekcja].map((o) => <figure key={o.kto}><blockquote>{o.tekst}</blockquote><figcaption>{o.kto}</figcaption></figure>)}</div>
      </section>

      <section className="container area" aria-labelledby="area-h">
        <div><h2 id="area-h">Gdzie dojeżdżamy</h2><p className="lead">Tu pomiar umawiamy od razu. Dalej najpierw ustalamy projekt i cenę.</p><Link className="link" href="/obszar-dzialania/">Obszar działania i dojazd</Link></div>
        <Towns strefy={["A"]} />
      </section>

      <section className="container faq-teaser" aria-labelledby="faq-h">
        <h2 id="faq-h">Zanim zapytasz</h2>
        <div><FaqList items={[FAQ[1].pytania[0], FAQ[0].pytania[0], FAQ[2].pytania[1], FAQ[1].pytania[2]]} /><Link className="link" href="/faq/">Wszystkie pytania</Link></div>
      </section>

      <ContactBand />
      <Ld data={{ "@type": "WebSite", name: FIRMA.nazwa, url: FIRMA.url, inLanguage: "pl", publisher: { "@id": `${FIRMA.url}/#firma` } }} />
    </>
  );
}
