import type { Metadata } from "next";
import Link from "next/link";
import { ContactBand } from "@/components/ContactBand";
import { Crumbs } from "@/components/Ld";
import { PODPIS, Wiz } from "@/components/Wiz";
import { USLUGI } from "@/content/oferta";

export const metadata: Metadata = { title: { absolute: "Meble na zamówienie: Sierpc i Płock | Formatka Meble" }, description: "Kuchnie, szafy, garderoby, łazienki, pokój dziecka, biuro i ściana RTV. Zobacz, co robimy na zamówienie w Sierpcu, Płocku i okolicach.", alternates: { canonical: "/oferta/" } };

export default function Oferta() {
  return (
    <>
      <div className="container page">
        <Crumbs items={[["/oferta/", "Oferta"]]} />
        <div className="page__head"><h1>Meble na zamówienie do każdego pomieszczenia</h1><p className="lead">Wybierz, od czego zaczynasz. Cenę i układ sprawdzisz sam, zanim do nas zadzwonisz.</p></div>
        <div className="offers">
          {USLUGI.map((u, i) => (
            <article className="offer" id={u.anchor} key={u.slug}>
              <Wiz n={u.foto} alt={u.alt} eager={i === 0} />
              <div><h2><Link href={`/oferta/${u.slug}/`}>{u.nazwa}</Link></h2><p>{u.opis}</p>
                <div className="actions">{u.cennik ? <Link className="btn btn--quiet" href={`/wycena/?co=${u.cennik}`}>Policz cenę</Link> : <Link className="btn btn--quiet" href={`/projektuj/?typ=${u.typ}`}>Zaprojektuj</Link>}<Link className="link" href={`/oferta/${u.slug}/`}>Co ustalamy</Link></div></div>
            </article>
          ))}
        </div>
        <p className="note">{PODPIS}</p>
      </div>
      <ContactBand />
    </>
  );
}
