import type { Metadata } from "next";
import { ContactBand } from "@/components/ContactBand";
import { FIRMA } from "@/content/firma";
import { OCENA, OPINIE } from "@/content/opinie";

export const metadata: Metadata = { title: "Opinie klientów i inspiracje", description: `Średnia ${OCENA.srednia} na 5 w Google. Przeczytaj, co mówią klienci Formatki Meble z Sierpca, Płocka i okolic.`, alternates: { canonical: "/portfolio/" } };
const FOTO = [["kuchnia", "Jasna kuchnia z wyspą i zabudową w ciemnym drewnie"], ["salon", "Salon z zabudową ściany telewizyjnej"], ["szafa", "Szafa we wnęce z przesuwanymi drzwiami"], ["szafka", "Drewniana szafka na wysokich nogach"], ["pokoj-dziecka", "Pokój dziecka z długim biurkiem"], ["kuchnia-drewno", "Kuchnia ze stołem i zabudową w drewnie"], ["lazienka", "Łazienka z długim blatem i białymi szafkami"], ["biuro", "Gabinet z drewnianym biurkiem i komodą"]];
const data = (d: string) => d.length === 4 ? d : new Date(d).toLocaleDateString("pl-PL", { month: "long", year: "numeric", timeZone: "UTC" });

export default function Portfolio() {
  return (
    <>
      <div className="container page">
        <div className="page__head"><h1>Klienci dają nam {OCENA.srednia} na 5</h1><p className="lead">To średnia z {OCENA.liczba} opinii w Google, stan na {OCENA.stan}. Oto niektóre z nich.</p></div>
        <div className="reviews">{OPINIE.map((o) => <figure key={o.kto}><blockquote>{o.tekst}</blockquote><figcaption>{o.kto}, {data(o.data)}</figcaption></figure>)}</div>
        <p className="note">Opinie pochodzą z naszej <a href={FIRMA.wizytowka}>wizytówki Google</a>. Nie sprawdzamy, czy ich autorzy byli naszymi klientami.</p>
        <section aria-labelledby="insp">
          <h2 id="insp">Inspiracje do rozmowy</h2>
          <div className="gallery">{FOTO.map(([f, alt]) => <span className="photo" key={f}><img src={`/img/${f}.webp`} width={660} height={440} alt={alt} loading="lazy" /></span>)}</div>
          <p className="note">Zdjęcia poglądowe, nie nasze realizacje.</p>
          <div className="pending"><div><h3>Nasze realizacje</h3><p>Galerię na stronie przygotowujemy. Bieżące zdjęcia znajdziesz na Facebooku.</p></div><a className="btn btn--quiet" href={FIRMA.facebook}>Zobacz na Facebooku</a></div>
        </section>
      </div>
      <ContactBand />
    </>
  );
}
