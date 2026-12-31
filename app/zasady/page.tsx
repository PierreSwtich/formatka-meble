import type { Metadata } from "next";
import { ContactBand } from "@/components/ContactBand";
import { Crumbs } from "@/components/Ld";
import { SEKCJE } from "@/content/zasady";

export const metadata: Metadata = { title: { absolute: "Zasady współpracy: umowa, termin, gwarancja | Formatka" }, description: "Jak wygląda wycena, pomiar, umowa, zaliczka, termin i gwarancja na meble na wymiar w pracowni Formatka Meble w Sierpcu.", alternates: { canonical: "/zasady/" } };

export default function Zasady() {
  return (
    <>
      <div className="container page">
        <Crumbs items={[["/zasady/", "Zasady współpracy"]]} />
        <div className="page__head"><h1>Jasne zasady od wyceny po gwarancję</h1><p className="lead">To, co ustalimy dla Twojego zamówienia, zapisujemy w umowie.</p></div>
        {SEKCJE.map((s) => <section className="decide" key={s.tytul}><h2>{s.tytul}</h2><dl>{s.punkty.map((x) => <div key={x.co}><dt>{x.co}</dt><dd>{x.po}</dd></div>)}</dl></section>)}
      </div>
      <ContactBand />
    </>
  );
}
