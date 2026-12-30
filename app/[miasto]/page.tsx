import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactBand } from "@/components/ContactBand";
import { Elevation } from "@/components/Elevation";
import { FaqList } from "@/components/FaqList";
import { Crumbs, Ld } from "@/components/Ld";
import { FIRMA } from "@/content/firma";
import { MIASTA } from "@/content/miasta";
import { REALIZACJE } from "@/content/realizacje";
import { STRONY_MIAST } from "@/content/strony-miast";
import { cm } from "@/lib/projekt/model";
import { DEFAULT_ROOM, template } from "@/lib/projekt/templates";

type P = { params: Promise<{ miasto: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => STRONY_MIAST.map((m) => ({ miasto: m.slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { miasto } = await params, m = STRONY_MIAST.find((x) => x.slug === miasto)!;
  return { title: { absolute: m.tytul }, description: m.meta, alternates: { canonical: `/${m.slug}/` }, ...(m.indeksuj ? {} : { robots: { index: false, follow: true } }) };
}

export default async function Miasto({ params }: P) {
  const { miasto } = await params, m = STRONY_MIAST.find((x) => x.slug === miasto);
  if (!m) notFound();
  const zdalnie = MIASTA.find((x) => x.nazwa === m.miasto)?.strefa === "C", prace = REALIZACJE.filter((r) => r.miasto === m.miasto);
  return (
    <>
      <div className="container page">
        <Crumbs items={[["/obszar-dzialania/", "Obszar działania"], [`/${m.slug}/`, m.miasto]]} />
        <div className="page__head"><h1>{m.h1}</h1><p className="lead">{m.lead}</p>
          <div className="actions"><Link className="btn" href="/wycena/">Policz cenę</Link><Link className="btn btn--quiet" href={zdalnie ? "/projektuj/" : "/umow-pomiar/"}>{zdalnie ? "Zaprojektuj w 3D" : "Umów pomiar"}</Link></div></div>
        {m.zabudowa.map((b) => (
          <section className="try" key={b.h}><div><h2>{b.h}</h2><p>{b.p}</p><Link className="btn btn--quiet" href={`/projektuj/?typ=${b.typ}&w=${b.w}`}>Otwórz układ {cm(b.w)} cm</Link></div>
            <Elevation design={template(b.typ, { ...DEFAULT_ROOM[b.typ], w: b.w })} dims label={`Układ na ścianę ${cm(b.w)} cm, rysunek z wymiarami`} /></section>
        ))}
        {prace.length > 0 && <section className="section"><h2>Zrobione w tej okolicy</h2><div className="gallery">{prace.map((r) => <figure key={r.tytul} className="photo"><img src={`/img/realizacje/${r.zdjecia[0]}`} alt={r.alt} loading="lazy" /></figure>)}</div></section>}
        <section className="decide" aria-labelledby="doj"><h2 id="doj">Dojazd i pomiar</h2><div><p>{m.dojazd}</p><Link className="link" href="/obszar-dzialania/">Wszystkie miejscowości</Link></div></section>
        <section className="faq-teaser" aria-labelledby="pyt"><h2 id="pyt">Pytania</h2><FaqList items={m.pytania} /></section>
      </div>
      <ContactBand />
      <Ld data={{ "@type": "Service", name: m.h1, serviceType: "Meble na wymiar", url: `${FIRMA.url}/${m.slug}/`, provider: { "@id": `${FIRMA.url}/#firma` }, areaServed: { "@type": "City", name: m.miasto } }} />
    </>
  );
}
