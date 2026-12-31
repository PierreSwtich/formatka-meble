import type { Metadata } from "next";
import Link from "next/link";
import { ContactBand } from "@/components/ContactBand";
import { Crumbs } from "@/components/Ld";
import { PODPIS, Wiz } from "@/components/Wiz";
import { PORADNIKI } from "@/content/poradnik";

export const metadata: Metadata = { title: { absolute: "Poradnik: meble na wymiar bez wpadek | Formatka Meble" }, description: "Ceny, pomiar, materiały i układy szafek wyjaśnione przez pracownię meblową z Sierpca. Krótko, z rysunkami i wymiarami.", alternates: { canonical: "/poradnik/" } };

export default function Spis() {
  return (
    <>
      <div className="container page">
        <Crumbs items={[["/poradnik/", "Poradnik"]]} />
        <div className="page__head"><h1>Poradnik o meblach na wymiar</h1><p className="lead">To, co warto wiedzieć przed pierwszą rozmową ze stolarzem.</p></div>
        <ul className="rooms__grid rooms__grid--5">{PORADNIKI.map((p, i) => <li key={p.slug}><Link href={`/poradnik/${p.slug}/`}><Wiz n={p.foto} alt="" eager={i === 0} sizes={i ? "(max-width: 60rem) 50vw, 33vw" : "(max-width: 60rem) 100vw, 66vw"} /><span className="rooms__cap" style={{ display: "block" }}><b>{p.h1}</b><span style={{ display: "block", whiteSpace: "normal" }}>{p.skrot}</span></span></Link></li>)}</ul>
        <p className="note">{PODPIS}</p>
      </div>
      <ContactBand />
    </>
  );
}
