"use client";
import { useCallback, useEffect, useState } from "react";
import { DEFAULT_ROOM, template } from "@/lib/projekt/templates";
import { ROOM_TYPES, cm, roomName, type Design, type RoomType } from "@/lib/projekt/model";
import { decodeDesign, loadLocal, parseDesignText } from "@/lib/projekt/store";
import { Elevation } from "@/components/Elevation";
import { QuoteForm } from "@/components/QuoteForm";
import { Editor } from "./Editor";

type Screen = { at: "start" } | { at: "plik" } | { at: "edytor"; design: Design };

export function Studio() {
  const [screen, setScreen] = useState<Screen>({ at: "start" });
  const [saved, setSaved] = useState<Design | null>(null);
  const [badLink, setBadLink] = useState(false);

  const read = useCallback(() => {
    const code = location.hash.startsWith("#p=") ? location.hash.slice(3) : null;
    const q = new URLSearchParams(location.search);
    setSaved(loadLocal());
    if (code) {
      const d = decodeDesign(code);
      setBadLink(!d);
      return setScreen(d ? { at: "edytor", design: d } : { at: "start" });
    }
    if (q.get("start") === "plik") return setScreen({ at: "plik" });
    const t = ROOM_TYPES.find((r) => r.id === q.get("typ"));
    setScreen(t ? { at: "edytor", design: template(t.id) } : { at: "start" });
  }, []);
  useEffect(() => { read(); addEventListener("popstate", read); return () => removeEventListener("popstate", read); }, [read]);

  const go = (s: Screen, url: string) => { history.pushState(null, "", url); setScreen(s); scrollTo(0, 0); };
  const start = (t: RoomType) => go({ at: "edytor", design: template(t) }, `/projektuj/?typ=${t}`);
  const openFile = async (f: File) => {
    const d = parseDesignText(await f.text());
    if (d) go({ at: "edytor", design: d }, "/projektuj/");
    return !!d;
  };

  if (screen.at === "edytor") return <Editor initial={screen.design} onExit={() => { setSaved(loadLocal()); go({ at: "start" }, "/projektuj/"); }} />;

  if (screen.at === "plik") return (
    <div className="container page upload">
      <div className="page__head">
        <h1>Wyślij gotowy projekt</h1>
        <p className="lead">Dodaj plik, zdjęcie albo szkic na kartce. Wycenimy go bez zmian albo poprawimy to, co wskażesz.</p>
        <button type="button" className="link linkish" onClick={() => go({ at: "start" }, "/projektuj/")}>Wolę zaprojektować tutaj</button>
      </div>
      <QuoteForm filesFirst sprawy={["Wycena", "Poprawki w projekcie"]} submit="Wyślij projekt" onProjectFile={openFile}
        placeholder="Na przykład: proszę o wycenę bez zmian. Albo: zamiast drzwi przy oknie wolę trzy szuflady." />
    </div>
  );

  return (
    <div className="container page start">
      <div className="page__head">
        <h1>Co projektujemy?</h1>
        <p className="lead">Wybierz pomieszczenie. Dostaniesz gotowy układ, który dopasujesz do swojej ściany.</p>
      </div>
      {badLink && <p className="fail" role="alert">Ten link do projektu jest uszkodzony. Poproś o nowy albo zacznij od zera.</p>}
      {saved && (
        <button type="button" className="resume" onClick={() => go({ at: "edytor", design: saved }, "/projektuj/")}>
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
      <div className="start__file">
        <h2>Projekt już jest?</h2>
        <p>Wyślij PDF, zdjęcie, szkic lub plik z programu do wyceny albo poprawy.</p>
        <button type="button" className="btn btn--quiet" onClick={() => go({ at: "plik" }, "/projektuj/?start=plik")}>Wyślij gotowy projekt</button>
      </div>
    </div>
  );
}
