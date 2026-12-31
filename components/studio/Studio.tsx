"use client";
import { useCallback, useEffect, useState, Suspense, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { DEFAULT_ROOM, template } from "@/lib/projekt/templates";
import { LIMITS, ROOM_TYPES, cm, roomName, type Design, type RoomType } from "@/lib/projekt/model";
import { decodeDesign, loadLocal, parseDesignText, saveLocal } from "@/lib/projekt/store";
import { Elevation } from "@/components/Elevation";
import { QuoteForm } from "@/components/QuoteForm";
import { INTEGRACJE } from "@/content/integracje";
import { zdarzenie } from "@/lib/zdarzenia";
import { STANDARDY } from "@/content/cennik";
import { Editor, type Opcje } from "./Editor";
import { ZeZdjecia } from "./ZeZdjecia";

type Screen = { at: "start" } | { at: "plik" } | { at: "zdjecie" } | { at: "edytor"; design: Design; uwagi?: string[]; nr: number; opcje: Opcje };

/** Wybór z kalkulatora przechodzi w adresie, żeby edytor zaczął od tej samej ceny. */
const OPCJE = ["standard", "vat", "druga", "przesuwne"];
function czytajOpcje(): Opcje {
  const q = new URLSearchParams(location.search), druga = Number(q.get("druga"));
  return {
    standard: STANDARDY.find((x) => x.id === q.get("standard"))?.id ?? "komfort",
    vat: q.get("vat") === "23" ? 23 : 8,
    ustalone: [
      druga >= 1200 && druga <= 5000 && `Edytor pokazuje jedną ścianę. Drugą, ${cm(druga)} cm, doliczymy w wycenie.`,
      q.get("przesuwne") === "1" && "Edytor rysuje drzwi otwierane. W wycenie uwzględnimy przesuwne, które są droższe.",
    ].filter((x): x is string => !!x),
  };
}

export function Studio() {
  const [screen, setScreen] = useState<Screen>({ at: "start" });
  const [saved, setSaved] = useState<Design | null>(null);
  const [badLink, setBadLink] = useState(false);

  const adres = useRef<string | null>(null); // parametry, które ten ekran już pokazuje
  const licznik = useRef(0);
  const edytor = (design: Design, uwagi?: string[]): Screen => ({ at: "edytor", design, uwagi, nr: ++licznik.current, opcje: czytajOpcje() });

  const read = useCallback(() => {
    adres.current = location.search.slice(1);
    const code = location.hash.startsWith("#p=") ? location.hash.slice(3) : null;
    const q = new URLSearchParams(location.search), mam = loadLocal();
    setSaved(mam);
    setBadLink(false);
    if (code) {
      const d = decodeDesign(code);
      setBadLink(!d);
      if (!d) return setScreen({ at: "start" });
      adres.current = "projekt=link";
      history.replaceState(null, "", `/projektuj/?projekt=link${location.hash}`);
      return setScreen(edytor(d));
    }
    if (q.get("projekt") === "moj" && mam) return setScreen(edytor(mam));
    if (q.get("start") === "plik") return setScreen({ at: "plik" });
    if (q.get("start") === "zdjecie") return setScreen({ at: "zdjecie" });
    const t = ROOM_TYPES.find((r) => r.id === q.get("typ"));
    const w = Number(q.get("w")), room = t && { ...DEFAULT_ROOM[t.id], ...(w >= LIMITS.roomW[0] && w <= LIMITS.roomW[1] ? { w } : {}) };
    setScreen(t ? edytor(template(t.id, room)) : { at: "start" });
  }, []);
  useEffect(() => {
    addEventListener("popstate", read);
    addEventListener("hashchange", read);
    return () => { removeEventListener("popstate", read); removeEventListener("hashchange", read); };
  }, [read]);
  // Link w menu lub stopce zmienia tylko parametry tej samej strony, więc trzeba je śledzić. Własne przejścia pomijamy.
  const zmiana = useCallback(() => { if (location.search.slice(1) !== adres.current) read(); }, [read]);
  const sledz = <Suspense><Sledz onZmiana={zmiana} /></Suspense>;

  const go = (s: Screen, url: string) => { adres.current = url.split("?")[1] ?? ""; history.pushState(null, "", url); setScreen(s); scrollTo(0, 0); };
  const start = (t: RoomType) => { zdarzenie("projekt_start", { typ: t }); go(edytor(template(t)), `/projektuj/?typ=${t}`); };
  // Plik i szkic klient dodał celowo, więc od razu stają się jego zapisanym projektem.
  const otworz = (d: Design, uwagi?: string[]) => { saveLocal(d); go(edytor(d, uwagi), "/projektuj/?projekt=moj"); };
  // Gotowy układ i cudzy link zapisują się dopiero po pierwszej zmianie. Odświeżenie strony wraca wtedy do zmienionego projektu.
  const zmieniony = useCallback(() => {
    const q = new URLSearchParams(location.search), n = new URLSearchParams({ projekt: "moj" });
    for (const k of OPCJE) if (q.get(k)) n.set(k, q.get(k)!);
    if (adres.current === String(n) && !location.hash) return;
    adres.current = String(n);
    history.replaceState(null, "", `/projektuj/?${n}`);
  }, []);
  const openFile = async (f: File) => {
    const d = parseDesignText(await f.text());
    if (d) otworz(d);
    return !!d;
  };

  if (screen.at === "edytor") return <>{sledz}<Editor key={screen.nr} initial={screen.design} uwagi={screen.uwagi} opcje={screen.opcje} onZmiana={zmieniony} onExit={() => { setSaved(loadLocal()); go({ at: "start" }, "/projektuj/"); }} /></>;

  if (screen.at === "zdjecie") return <>{sledz}<ZeZdjecia onBack={() => go({ at: "start" }, "/projektuj/")} onSzkic={otworz} /></>;

  if (screen.at === "plik") return (
    <div className="container page upload">{sledz}
      <div className="page__head">
        <h1>Wyślij gotowy projekt</h1>
        <p className="lead">Od architekta, z innego programu albo narysowany na kartce. Wycenimy go bez zmian albo poprawimy to, co wskażesz.</p>
        <dl className="formats">
          <div><dt>Do obejrzenia</dt><dd>PDF, JPG, PNG, HEIC</dd></div>
          <div><dt>Z CAD</dt><dd>DWG, DXF, SKP, OBJ, IFC, STEP, GLB</dd></div>
          <div><dt>Z tej strony</dt><dd>plik .json otworzy się od razu w edytorze</dd></div>
          <div><dt>Inne programy</dt><dd>spakuj do ZIP i dołącz PDF lub zrzut ekranu</dd></div>
        </dl>
        <button type="button" className="link linkish" onClick={() => go({ at: "start" }, "/projektuj/")}>Wolę zaprojektować tutaj</button>
      </div>
      <QuoteForm filesFirst sprawy={["Wycena", "Poprawki w projekcie"]} submit="Wyślij projekt" onProjectFile={openFile}
        placeholder="Na przykład: proszę o wycenę bez zmian. Albo: zamiast drzwi przy oknie wolę trzy szuflady." />
    </div>
  );

  return (
    <div className="container page start">{sledz}
      <div className="page__head">
        <h1>Zaprojektuj kuchnię lub szafę online</h1>
        <p className="lead">Wybierz pomieszczenie i dopasuj gotowy układ do swojej ściany. Cena zmienia się razem z projektem.</p>
      </div>
      {badLink && <p className="fail" role="alert">Ten link do projektu jest uszkodzony. Poproś o nowy albo zacznij od zera.</p>}
      {saved && (
        <button type="button" className="resume" onClick={() => go(edytor(saved), "/projektuj/?projekt=moj")}>
          <span className="resume__pic"><Elevation design={saved} crop label="" /></span>
          <span><b>Wróć do swojego projektu</b><small>{roomName(saved.type)}, ściana {cm(saved.room.w)} cm</small></span>
        </button>
      )}
      <ul className="types">
        {ROOM_TYPES.map((r) => (
          <li key={r.id}><button type="button" onClick={() => start(r.id)}>
            <span className="types__pic"><Elevation design={template(r.id, r.id === "wlasny" ? { w: 800, h: 1500, d: 3000 } : DEFAULT_ROOM[r.id])} label="" /></span><b>{r.name}</b>
          </button></li>
        ))}
      </ul>
      <ul className="start__alt">
        <li><h2>Masz zdjęcie miejsca?</h2><p>{INTEGRACJE.szkicAi ? "Podaj wymiary ściany, a po chwili zobaczysz pierwszy układ szafek." : "Podaj wymiary ściany, a projektant odeśle Ci pierwszy układ szafek."}</p><button type="button" className="btn btn--quiet" onClick={() => go({ at: "zdjecie" }, "/projektuj/?start=zdjecie")}>Zacznij od zdjęcia</button></li>
        <li><h2>Masz gotowy projekt?</h2><p>Wyślij PDF, szkic albo plik z CAD do wyceny lub poprawy.</p><button type="button" className="btn btn--quiet" onClick={() => go({ at: "plik" }, "/projektuj/?start=plik")}>Wyślij projekt</button></li>
      </ul>
      <section className="decide" aria-labelledby="jak"><h2 id="jak">Jak to działa</h2><dl>
        <div><dt>Wymiary</dt><dd>Wpisujesz szerokość i wysokość ściany. Szafki dzielą się na równe fronty i wypełniają ją od brzegu do brzegu.</dd></div>
        <div><dt>Szafki i kolory</dt><dd>Dodajesz szuflady, półki, drążki i sprzęty. Edytor ostrzega, gdy półka jest za długa albo szuflada za wysoka.</dd></div>
        <div><dt>Po wysłaniu</dt><dd>Projekt sprawdza człowiek z pracowni w Sierpcu i odsyła wycenę. Produkcja zaczyna się dopiero po pomiarze, umowie i Twojej akceptacji.</dd></div>
        <div><dt>Bez konta</dt><dd>Projekt zapisuje się w Twojej przeglądarce. Możesz go też pobrać do CAD, wydrukować albo wysłać linkiem.</dd></div>
      </dl></section>
    </div>
  );
}

function Sledz({ onZmiana }: { onZmiana: () => void }) {
  const q = useSearchParams().toString();
  useEffect(onZmiana, [q, onZmiana]);
  return null;
}
