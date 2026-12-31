import type { Metadata } from "next";
import Link from "next/link";
import { ContactBand } from "@/components/ContactBand";
import { Crumbs } from "@/components/Ld";
import { QuoteForm } from "@/components/QuoteForm";
import { Wiz } from "@/components/Wiz";

export const metadata: Metadata = { title: { absolute: "Wykonanie mebli z projektu architekta | Formatka Meble" }, description: "Dla architektów i projektantów wnętrz: wyślij rysunki PDF, DWG, SKP lub IFC, a wycenimy wykonanie i montaż zabudowy. Sierpc, Płock i okolice.", alternates: { canonical: "/dla-projektantow/" } };

const PLIKI = [
  ["DXF", "rysunek w mm, widok z przodu i z góry", "AutoCAD, LibreCAD"],
  ["DAE", "bryła 3D z zapisaną jednostką", "SketchUp, Sweet Home 3D"],
  ["OBJ", "bryła 3D, jednostka mm", "PRO100, Fusion, Blender"],
  ["CSV", "lista formatek", "Excel i arkusze"],
  ["JSON", "pełny projekt do dalszej edycji", "edytor na tej stronie"],
];

export default function DlaProjektantow() {
  return (
    <>
      <div className="container page">
        <Crumbs items={[["/dla-projektantow/", "Dla projektantów"]]} />
        <div className="split">
          <div className="page__head"><h1>Ty projektujesz, my wykonujemy</h1><p className="lead">Wyślij rysunki zabudowy, a odeślemy cenę wykonania i listę miejsc, które trzeba doprecyzować.</p><p>Projekt pozostaje Twój. Zmiany konstrukcyjne zgłaszamy Tobie, zanim porozmawiamy o nich z klientem.</p></div>
          <Wiz n="probki" alt="Próbki płyt: burgund, orzech, dąb, zieleń i szarości obok linijki i ołówka" eager />
        </div>
        <section className="decide" aria-labelledby="co"><h2 id="co">Co dołączyć</h2><dl>
          <div><dt>Rysunki</dt><dd>PDF z wymiarami każdej ściany. DWG, DXF, SKP, OBJ, IFC lub STEP, jeśli je masz.</dd></div>
          <div><dt>Materiały</dt><dd>Producent i numer dekoru, rodzaj frontów, blat, grubości.</dd></div>
          <div><dt>Okucia i sprzęt</dt><dd>Modele zawiasów, prowadnic i urządzeń do zabudowy.</dd></div>
          <div><dt>Terminy</dt><dd>Etap budowy i data, na którą meble są potrzebne.</dd></div>
        </dl></section>
        <section className="decide" aria-labelledby="eks"><div><h2 id="eks">Pliki z naszego edytora</h2><p className="note">Wymiary po imporcie sprawdź na jednej szafce. W SketchUp przy DXF ustaw skalę na milimetry.</p><Link className="link" href="/projektuj/">Otwórz edytor</Link></div>
          <div className="scrollx"><table className="ptable"><thead><tr><th scope="col">Plik</th><th scope="col">Co zawiera</th><th scope="col">Gdzie otworzyć</th></tr></thead><tbody>{PLIKI.map((p) => <tr key={p[0]}><th scope="row">{p[0]}</th><td>{p[1]}</td><td>{p[2]}</td></tr>)}</tbody></table></div></section>
        <section className="calc__send" aria-labelledby="wys"><div><h2 id="wys">Wyślij projekt</h2><p>Jeśli plik ma więcej niż 10 MB, wklej w uwagach link do dysku.</p></div><QuoteForm filesFirst sprawy={["Wycena"]} kontekst="Zapytanie od projektanta" submit="Wyślij do wyceny" placeholder="Zakres, termin, link do większych plików." /></section>
      </div>
      <ContactBand />
    </>
  );
}
