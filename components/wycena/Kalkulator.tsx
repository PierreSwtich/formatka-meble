"use client";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { CENNIK, OPIS_VAT, OPIS_WYNIKU, POZA_CENA, STANDARDY, SZYBKA, W_CENIE, type Mebel, type Standard } from "@/content/cennik";
import { Elevation } from "@/components/Elevation";
import { QuoteForm } from "@/components/QuoteForm";
import { cm } from "@/lib/projekt/model";
import { template } from "@/lib/projekt/templates";
import { szybkaWycena, zakresTekst } from "@/lib/wycena/cena";
import { zdarzenie } from "@/lib/zdarzenia";
import { Wymiar } from "./Wymiar";

const LISTA = Object.keys(SZYBKA) as Mebel[];
const rysunek = (m: Mebel, w: number, h = 2600) => template(SZYBKA[m].typ, { w, h, d: 3000 });

export function Kalkulator() {
  const [mebel, setMebel] = useState<Mebel>("kuchnia");
  const [szer, setSzer] = useState(SZYBKA.kuchnia.start);
  const [wL, setWL] = useState(false);
  const [druga, setDruga] = useState(2400);
  const [przesuwne, setPrzesuwne] = useState(false);
  const [standard, setStandard] = useState<Standard>("komfort");
  const [stala, setStala] = useState(true);
  const wyslij = useRef<HTMLElement>(null);

  useEffect(() => {
    const q = new URLSearchParams(location.search), co = q.get("co") as Mebel | null, w = Number(q.get("w"));
    if (!co || !LISTA.includes(co)) return;
    const [a, b] = SZYBKA[co].szer;
    setMebel(co);
    setSzer(w >= a && w <= b ? Math.round(w / 10) * 10 : SZYBKA[co].start);
  }, []);
  const start = useRef(false);
  const zmiana = () => { if (!start.current) { start.current = true; zdarzenie("wycena_start"); } };

  const m = SZYBKA[mebel], vat = stala ? 8 : 23;
  const dane = { mebel, szer, druga: wL ? druga : undefined, przesuwne, vat } as const;
  const wynik = szybkaWycena({ ...dane, standard });
  const design = useMemo(() => rysunek(mebel, szer), [mebel, szer]);
  const nazwaSt = STANDARDY.find((s) => s.id === standard)!.nazwa;
  const kontekst = [
    `Wycena orientacyjna: ${m.nazwa}, ściana ${cm(szer)} cm${mebel === "kuchnia" && wL ? ` + druga ściana ${cm(druga)} cm (układ L)` : ""}${mebel === "szafa" ? `, drzwi ${przesuwne ? "przesuwne" : "otwierane"}` : ""}`,
    `Standard: ${nazwaSt}, VAT ${vat}%`,
    CENNIK.pokazuj && `Klient widział: ${zakresTekst(wynik)} brutto z montażem`,
  ].filter(Boolean).join("\n");
  const doFormularza = () => { zdarzenie("wycena_wynik", { mebel, standard, od: wynik.od, do: wynik.do }); wyslij.current?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); wyslij.current?.querySelector<HTMLElement>("h2")?.focus({ preventScroll: true }); };

  return (
    <>
      <div className="calc" onChange={zmiana}>
        <div className="calc__q">
          <fieldset><legend>Co ma powstać?</legend>
            <div className="tiles">{LISTA.map((k) => (
              <label key={k}><input type="radio" name="mebel" checked={k === mebel} onChange={() => { setMebel(k); setSzer(SZYBKA[k].start); }} />
                <span><Elevation design={rysunek(k, SZYBKA[k].start)} crop label="" />{SZYBKA[k].nazwa}</span></label>
            ))}</div>
          </fieldset>
          <fieldset><legend>Jak długa jest ściana?</legend>
            <Wymiar label="Szerokość zabudowy" value={szer} limits={m.szer} onChange={setSzer} step={50} />
            {mebel === "kuchnia" && <>
              <label className="check"><input type="checkbox" checked={wL} onChange={(e) => setWL(e.target.checked)} /><span>Kuchnia skręca na drugą ścianę</span></label>
              {wL && <Wymiar label="Druga ściana, mierzona od rogu" value={druga} limits={[1200, 5000]} onChange={setDruga} step={50} />}
            </>}
            {mebel === "szafa" && <div className="seg" role="radiogroup" aria-label="Drzwi szafy">{[["Otwierane", false], ["Przesuwne", true]].map(([n, v]) => <label key={String(n)}><input type="radio" name="drzwi" checked={przesuwne === v} onChange={() => setPrzesuwne(v as boolean)} /><span>{n}</span></label>)}</div>}
          </fieldset>
          <fieldset><legend>Jaki standard?</legend>
            <div className="levels">{STANDARDY.map((s) => (
              <label key={s.id}><input type="radio" name="standard" checked={s.id === standard} onChange={() => setStandard(s.id)} />
                <span><b>{s.nazwa}</b>{CENNIK.pokazuj && <em>{zakresTekst(szybkaWycena({ ...dane, standard: s.id }))}</em>}<small>{s.opis}</small></span></label>
            ))}</div>
          </fieldset>
          <fieldset><legend>Gdzie staną meble?</legend>
            <label className="check"><input type="checkbox" checked={stala} onChange={(e) => setStala(e.target.checked)} /><span>W mieszkaniu do 150 m² albo domu do 300 m², przymocowane na stałe</span></label>
            <p className="field__hint">{OPIS_VAT}</p>
          </fieldset>
        </div>

        <aside className="calc__r" aria-label="Wynik">
          <Elevation design={design} dims="calosc" px={360} label={`Przykładowy układ: ${m.nazwa.toLowerCase()}, ${cm(szer)} cm`} />
          <div aria-live="polite">
            <span className="price">{CENNIK.pokazuj ? zakresTekst(wynik) : "Cenę podamy po obejrzeniu wymiarów"}</span>
            {CENNIK.pokazuj && <p>{nazwaSt}, brutto z VAT {vat}% i montażem. {OPIS_WYNIKU}</p>}
          </div>
          <button type="button" className="btn" onClick={doFormularza}>Poproś o dokładną wycenę</button>
          <Link className="link" href={`/projektuj/?typ=${m.typ}&w=${szer}&standard=${standard}&vat=${vat}${mebel === "kuchnia" && wL ? `&druga=${druga}` : ""}${mebel === "szafa" && przesuwne ? "&przesuwne=1" : ""}`} prefetch={false}>Ułóż szafki w 3D</Link>
          <Link className="link" href="/umow-pomiar/">Umów pomiar</Link>
          <div className="inout"><div><b>W cenie</b><ul>{W_CENIE.map((x) => <li key={x}>{x}</li>)}</ul></div><div><b>Poza ceną</b><ul>{POZA_CENA.map((x) => <li key={x}>{x}</li>)}</ul></div></div>
        </aside>
        {CENNIK.pokazuj && <div className="mbar"><span className="price">{zakresTekst(wynik)}</span><button type="button" className="btn btn--small" onClick={doFormularza}>Dokładna wycena</button></div>}
      </div>

      <section className="calc__send" ref={wyslij} aria-labelledby="send-h">
        <div><h2 id="send-h" tabIndex={-1}>Dokładna wycena</h2><p>Twój wybór dołączymy do wiadomości: {m.nazwa.toLowerCase()}, {cm(szer)} cm, standard {nazwaSt}. Zdjęcie miejsca bardzo pomaga, wystarczy z telefonu.</p></div>
        <QuoteForm stalaKategoria sprawy={["Wycena"]} kategoria={m.kategoria} kontekst={kontekst} opcjonalnyOpis submit="Wyślij do wyceny" placeholder="Kiedy meble mają być gotowe? Co już jest: podłoga, płytki, gniazdka?" />
      </section>
    </>
  );
}
