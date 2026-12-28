import type { Metadata } from "next";
import Link from "next/link";
import { ContactBand } from "@/components/ContactBand";
import { USLUGI } from "@/content/oferta";

export const metadata: Metadata = { title: "Oferta: kuchnie, szafy, łazienki na wymiar", description: "Kuchnie, szafy i garderoby, zabudowy łazienkowe, meble dla dzieci i do biura. Projekt, pomiar i montaż w Sierpcu, Płocku i okolicach.", alternates: { canonical: "/oferta/" } };

export default function Oferta() {
  return (
    <>
      <div className="container page">
        <div className="page__head"><h1>Meble do każdego pokoju</h1><p className="lead">Wybierz, od czego zaczynasz. Każdą zabudowę możesz najpierw ułożyć sam w przeglądarce.</p></div>
        <div className="offers">
          {USLUGI.map((u, i) => (
            <article className="offer" id={u.anchor} key={u.slug}>
              <span className="photo"><img src={`/img/${u.foto}.webp`} width={660} height={440} alt={u.alt} loading={i ? "lazy" : "eager"} /></span>
              <div><h2><Link href={`/oferta/${u.slug}/`}>{u.nazwa}</Link></h2><p>{u.opis}</p>
                <div className="actions"><Link className="btn btn--quiet" href={`/projektuj/?typ=${u.typ}`}>Zaprojektuj</Link><Link className="link" href={`/oferta/${u.slug}/`}>Co ustalamy przed wyceną</Link></div></div>
            </article>
          ))}
        </div>
        <p className="note">Zdjęcia poglądowe.</p>
      </div>
      <ContactBand />
    </>
  );
}
