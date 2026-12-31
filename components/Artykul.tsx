import type { Metadata } from "next";
import Link from "next/link";
import { FIRMA } from "@/content/firma";
import { OG } from "@/content/og";
import { PORADNIKI, type Poradnik } from "@/content/poradnik";
import { ContactBand } from "./ContactBand";
import { Crumbs, Ld } from "./Ld";
import { PODPIS, Wiz } from "./Wiz";

export const znajdz = (slug: Poradnik["slug"]) => PORADNIKI.find((p) => p.slug === slug)!;
export const metaPoradnika = (slug: Poradnik["slug"]): Metadata => { const p = znajdz(slug); return { title: { absolute: p.tytul }, description: p.meta, alternates: { canonical: `/poradnik/${slug}/` }, openGraph: { ...OG, type: "article" } }; };

export function Artykul({ slug, lead, cta, children }: { slug: Poradnik["slug"]; lead: string; cta: { h: string; p: string; href: string; label: string }; children: React.ReactNode }) {
  const p = znajdz(slug), dalej = PORADNIKI.filter((x) => x.slug !== slug).slice(0, 3), autor = { "@type": "Organization", "@id": `${FIRMA.url}/#firma`, name: FIRMA.nazwa };
  return (
    <>
      <div className="container page">
        <Crumbs items={[["/poradnik/", "Poradnik"], [`/poradnik/${slug}/`, p.h1]]} />
        <div className="page__head"><h1>{p.h1}</h1><p className="lead">{lead}</p><p className="note">Aktualizacja: {new Date(p.data).toLocaleDateString("pl-PL", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}</p></div>
        <div className="article">
          <article className="legal">{children}<p className="note">{PODPIS}</p></article>
          <aside><h2 style={{ fontSize: "var(--text-xl)" }}>{cta.h}</h2><p>{cta.p}</p><Link className="btn" href={cta.href}>{cta.label}</Link></aside>
        </div>
        <section className="starts" aria-labelledby="dalej"><h2 id="dalej">Czytaj dalej</h2><ul className="rows">{dalej.map((x) => <li key={x.slug}><Link href={`/poradnik/${x.slug}/`}><b>{x.h1}</b><span>{x.skrot}</span><svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6" /></svg></Link></li>)}</ul></section>
      </div>
      <ContactBand />
      <Ld data={{ "@type": "Article", headline: p.h1, description: p.meta, inLanguage: "pl", datePublished: p.data, dateModified: p.data, author: autor, publisher: autor, mainEntityOfPage: `${FIRMA.url}/poradnik/${slug}/`, image: `${FIRMA.url}/img/w/${p.foto}-1600.webp` }} />
    </>
  );
}
export { Wiz };
