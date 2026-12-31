import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactBand } from "@/components/ContactBand";
import { Elevation } from "@/components/Elevation";
import { Crumbs, Ld } from "@/components/Ld";
import { Wiz } from "@/components/Wiz";
import { CENNIK, OPIS_WYNIKU, STANDARDY, SZYBKA } from "@/content/cennik";
import { FIRMA } from "@/content/firma";
import { USLUGI } from "@/content/oferta";
import { PORADNIKI } from "@/content/poradnik";
import { OBSZAR } from "@/content/zasady";
import { cm } from "@/lib/projekt/model";
import { template } from "@/lib/projekt/templates";
import { szybkaWycena, zakresTekst } from "@/lib/wycena/cena";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => USLUGI.map((u) => ({ slug: u.slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params, u = USLUGI.find((x) => x.slug === slug)!;
  return { title: { absolute: u.tytul }, description: u.meta, alternates: { canonical: `/oferta/${slug}/` } };
}
const CZYTAJ: Record<string, string[]> = { kuchnie: ["ile-kosztuje-kuchnia-na-wymiar", "jak-zmierzyc-kuchnie", "kuchnia-w-bloku-z-wielkiej-plyty"], "szafy-i-garderoby": ["ile-kosztuje-szafa-na-wymiar", "zabudowa-pod-skosami"], "na-zamowienie": ["zabudowa-pod-skosami"] };

export default async function Usluga({ params }: P) {
  const { slug } = await params, u = USLUGI.find((x) => x.slug === slug);
  if (!u) notFound();
  const c = u.cennik && SZYBKA[u.cennik], czytaj = PORADNIKI.filter((p) => CZYTAJ[slug]?.includes(p.slug));
  const szer = c ? [c.start - 800, c.start, c.start + 1200].map((w) => Math.max(c.szer[0], w)) : [];
  return (
    <>
      <div className="container page">
        <Crumbs items={[["/oferta/", "Oferta"], [`/oferta/${slug}/`, u.skrot]]} />
        <div className="split">
          <div className="page__head"><h1>{u.nazwa}</h1><p className="lead">{u.lead}</p><p>{u.opis}</p>
            <div className="actions">{u.cennik && <Link className="btn" href={`/wycena/?co=${u.cennik}`}>Policz cenę</Link>}<Link className={u.cennik ? "btn btn--quiet" : "btn"} href={`/projektuj/?typ=${u.typ}`}>Zaprojektuj w 3D</Link></div></div>
          <Wiz n={u.foto} alt={u.alt} eager sizes="(max-width: 60rem) 100vw, 58vw" />
        </div>
        {c && CENNIK.pokazuj && (
          <section className="decide" aria-labelledby="ceny">
            <div><h2 id="ceny">Ile to kosztuje</h2><p className="note">Brutto z VAT 8% i montażem. {OPIS_WYNIKU}</p></div>
            <div className="scrollx"><table className="ptable"><thead><tr><th scope="col">Standard</th>{szer.map((w) => <th scope="col" key={w}>Ściana {cm(w)} cm</th>)}</tr></thead>
              <tbody>{STANDARDY.map((s) => <tr key={s.id}><th scope="row">{s.nazwa}</th>{szer.map((w) => <td className="nowrap" key={w} data-l={`Ściana ${cm(w)} cm`}>{zakresTekst(szybkaWycena({ mebel: u.cennik!, szer: w, standard: s.id, vat: 8 }))}</td>)}</tr>)}</tbody></table></div>
          </section>
        )}
        <section className="decide" aria-labelledby="ust"><h2 id="ust">Co ustalamy przed wyceną</h2><dl>{u.ustalamy.map((x) => <div key={x.co}><dt>{x.co}</dt><dd>{x.po}</dd></div>)}</dl></section>
        <section className="try" aria-labelledby="try">
          <div><h2 id="try">Zacznij od tego układu</h2><p>Wpisz szerokość swojej ściany, a szafki dopasują się same.</p><Link className="btn btn--quiet" href={`/projektuj/?typ=${u.typ}`}>Otwórz układ</Link></div>
          <Elevation design={template(u.typ)} dims label={`Przykładowy układ: ${u.nazwa.toLowerCase()}, rysunek z wymiarami`} />
        </section>
        {czytaj.length > 0 && <section className="starts" aria-labelledby="czyt"><h2 id="czyt">Warto przeczytać</h2><ul className="rows">{czytaj.map((p) => <li key={p.slug}><Link href={`/poradnik/${p.slug}/`}><b>{p.h1}</b><span>{p.skrot}</span><svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6" /></svg></Link></li>)}</ul></section>}
      </div>
      <ContactBand />
      <Ld data={{ "@type": "Service", name: u.nazwa, serviceType: u.nazwa, description: u.meta, url: `${FIRMA.url}/oferta/${slug}/`, provider: { "@id": `${FIRMA.url}/#firma` }, areaServed: OBSZAR.map((name) => ({ "@type": "City", name })) }} />
    </>
  );
}
