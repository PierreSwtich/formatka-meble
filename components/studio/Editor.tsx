"use client";
import { useCallback, useEffect, useMemo, useReducer, useRef, useState } from "react";
import { BODY_DECORS, DECORS, FRONT_DECORS, HANDLES, LIMITS, PLINTH, TOP_DECORS, WORKTOP_MAX_H, check, cm, fitToWall, layout, newId, roomName, type DecorId, type Design, type Module } from "@/lib/projekt/model";
import { describeModule, designToText, makeSpec, specToCsv } from "@/lib/projekt/spec";
import { encodeDesign, saveLocal } from "@/lib/projekt/store";
import type { FurnitureScene } from "@/lib/projekt/scene";
import { USLUGI } from "@/content/oferta";
import { Elevation } from "@/components/Elevation";
import { toHex } from "@/components/HeroWall";
import { Counter, NumberField } from "@/components/NumberField";
import { QuoteForm } from "@/components/QuoteForm";
import { CENNIK, OPIS_WYNIKU, STANDARDY, type Standard } from "@/content/cennik";
import { FIRMA } from "@/content/firma";
import { wycenaProjektu, zakresTekst, type Vat } from "@/lib/wycena/cena";
import { nazwaPliku, toDae, toDxf, toObj } from "@/lib/projekt/eksport";
import { zdarzenie } from "@/lib/zdarzenia";
import { BLOCKS } from "./catalog";

const STEPS = [{ id: "sciana", name: "Ściana" }, { id: "meble", name: "Szafki" }, { id: "kolory", name: "Kolory" }, { id: "wycena", name: "Wycena" }] as const;
type Step = (typeof STEPS)[number]["id"];

interface Hist { past: Design[]; now: Design; next: Design[] }
type Act = { t: "set"; d: Design } | { t: "undo" } | { t: "redo" };
function reduce(h: Hist, a: Act): Hist {
  if (a.t === "set") return { past: [...h.past.slice(-60), h.now], now: a.d, next: [] };
  if (a.t === "undo") return h.past.length ? { past: h.past.slice(0, -1), now: h.past[h.past.length - 1], next: [h.now, ...h.next] } : h;
  return h.next.length ? { past: [...h.past, h.now], now: h.next[0], next: h.next.slice(1) } : h;
}

const css = (n: string) => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
const download = (blob: Blob, name: string) => {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
};

export interface Opcje { standard: Standard; vat: Vat; ustalone: string[] }

export function Editor({ initial, uwagi, onExit, onZmiana, opcje }: { initial: Design; uwagi?: string[]; onExit: () => void; onZmiana?: () => void; opcje: Opcje }) {
  const [h, dispatch] = useReducer(reduce, { past: [], now: initial, next: [] });
  const design = h.now;
  const [step, setStep] = useState<Step>("sciana");
  const [picked, setPicked] = useState<string | null>(null);
  const [auto, setAuto] = useState(initial.type !== "wlasny");
  const [open, setOpen] = useState(false);
  const [view, setView] = useState<"3d" | "rysunek">("3d");
  const [front, setFront] = useState(false);
  const [gl, setGl] = useState<"czeka" | "jest" | "brak">("czeka");
  const [say, setSay] = useState("");
  const [adding, setAdding] = useState(false);
  const [standard, setStandard] = useState<Standard>(opcje.standard);
  const { vat, ustalone } = opcje;
  const canvas = useRef<HTMLCanvasElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const scene = useRef<FurnitureScene | null>(null);
  const latest = useRef({ design, picked });
  latest.current = { design, picked };

  const order = useMemo(() => layout(design), [design]);
  const selected = design.modules.find((m) => m.id === picked) ?? null;
  const nr = order.findIndex((m) => m.id === picked) + 1;
  const issues = useMemo(() => check(design), [design]);
  const errors = issues.filter((i) => i.level === "error");
  const spec = useMemo(() => makeSpec(design), [design]);
  const cena = useMemo(() => (CENNIK.pokazuj ? wycenaProjektu(design, standard, vat) : null), [design, standard, vat]);
  const nazwaSt = STANDARDY.find((s) => s.id === standard)!.nazwa;
  const plik = (tresc: string, typ: string, nazwa: string) => { zdarzenie("projekt_eksport", { format: nazwa.split(".").pop()! }); download(new Blob([tresc], { type: typ }), nazwa); };
  const service = USLUGI.find((u) => u.typ === design.type || (design.type === "garderoba" && u.typ === "szafa")) ?? USLUGI[USLUGI.length - 1];

  const set = useCallback((d: Design, keep?: string, fit = auto) => dispatch({ t: "set", d: fit ? fitToWall(d, keep) : d }), [auto]);
  const patch = (id: string, p: Partial<Module>) => set({ ...design, modules: design.modules.map((m) => (m.id === id ? { ...m, ...p } : m)) }, "w" in p ? id : undefined, auto && "w" in p);
  const pick = useCallback((id: string | null) => { setPicked(id); setAdding(false); if (id) setStep("meble"); }, []);

  const ruszony = h.past.length > 0 || h.next.length > 0;
  useEffect(() => { if (ruszony) { saveLocal(design); onZmiana?.(); } }, [design, ruszony, onZmiana]);
  useEffect(() => { if (!say) return; const t = setTimeout(() => setSay(""), 4000); return () => clearTimeout(t); }, [say]);
  // Nowy krok zaczyna się od nagłówka. Fokus przenosimy tylko wtedy, gdy zniknął przycisk, który go miał.
  const pierwszy = useRef(true);
  useEffect(() => {
    if (pierwszy.current) { pierwszy.current = false; return; }
    const h = panel.current?.querySelector<HTMLElement>("section h2");
    panel.current?.scrollTo(0, 0);
    if (!h) return;
    if (matchMedia("(max-width: 60rem)").matches) h.scrollIntoView({ block: "start" });
    if (!document.activeElement || document.activeElement === document.body) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
  }, [step, picked]);

  // Scena 3D żyje przez cały czas edycji.
  useEffect(() => {
    let dead = false, ro: ResizeObserver | undefined;
    (async () => {
      try {
        const { FurnitureScene } = await import("@/lib/projekt/scene");
        if (dead || !canvas.current || !stage.current) return;
        const s = new FurnitureScene(canvas.current, { orbit: true, wall: toHex(css("--color-room")), floor: toHex(css("--color-floor")), selection: toHex(css("--color-focus")), props: true, onPick: pick });
        scene.current = s;
        const el = stage.current;
        s.resize(el.clientWidth, el.clientHeight);
        s.setDesign(latest.current.design, latest.current.picked);
        s.frameRoom();
        ro = new ResizeObserver(() => { s.resize(el.clientWidth, el.clientHeight); s.frameRoom(); });
        ro.observe(el);
        setGl("jest");
      } catch { setGl("brak"); setView("rysunek"); }
    })();
    return () => { dead = true; ro?.disconnect(); scene.current?.dispose(); scene.current = null; };
  }, [pick]);
  useEffect(() => { scene.current?.setDesign(design, latest.current.picked); }, [design]);
  useEffect(() => { scene.current?.select(picked); }, [picked]);
  const { w: rw, h: rh } = design.room;
  useEffect(() => { scene.current?.frameRoom(front ? "przod" : "bok"); }, [rw, rh, front]);
  useEffect(() => { scene.current?.setOpen(open); }, [open]);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test((e.target as HTMLElement).tagName);
      if (typing) return;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") { e.preventDefault(); dispatch({ t: e.shiftKey ? "redo" : "undo" }); }
      else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "y") { e.preventDefault(); dispatch({ t: "redo" }); }
      else if (e.key === "Escape") setPicked(null);
    };
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  }, []);

  const setRoom = (p: Partial<Design["room"]>) => set({ ...design, room: { ...design.room, ...p } });
  const setFinish = (p: Partial<Design["finish"]>) => dispatch({ t: "set", d: { ...design, finish: { ...design.finish, ...p } } });

  const add = (id: string) => {
    if (design.modules.length >= LIMITS.modules) return setSay("Więcej szafek dodamy już razem, przy projekcie.");
    const m = BLOCKS.find((b) => b.id === id)!.make(design);
    const at = selected && selected.row === m.row ? design.modules.indexOf(selected) + 1 : design.modules.length;
    set({ ...design, modules: [...design.modules.slice(0, at), m, ...design.modules.slice(at)] });
    pick(m.id);
    setSay("Szafka dodana.");
  };
  const remove = (id: string) => { set({ ...design, modules: design.modules.filter((m) => m.id !== id) }); setPicked(null); setSay("Szafka usunięta. Możesz to cofnąć."); };
  const copy = (m: Module) => {
    if (design.modules.length >= LIMITS.modules) return;
    const c = { ...m, id: newId() }, i = design.modules.indexOf(m) + 1;
    set({ ...design, modules: [...design.modules.slice(0, i), c, ...design.modules.slice(i)] });
    setPicked(c.id);
  };
  const move = (m: Module, dir: -1 | 1) => {
    const row = design.modules.filter((x) => x.row === m.row), other = row[row.indexOf(m) + dir];
    if (!other) return;
    dispatch({ t: "set", d: { ...design, modules: design.modules.map((x) => (x === m ? other : x === other ? m : x)) } });
  };
  const share = async () => {
    const url = `${location.origin}/projektuj/#p=${encodeDesign(design)}`;
    try { await navigator.clipboard.writeText(url); setSay("Link do projektu skopiowany."); }
    catch { history.replaceState(null, "", location.pathname + location.search + new URL(url).hash); setSay("Skopiuj adres z paska przeglądarki."); }
  };
  const attach = async () => ({ tekst: designToText(design), dane: JSON.stringify(design), obraz: (await scene.current?.snapshot().catch(() => null)) ?? null });

  const rowOf = selected ? design.modules.filter((m) => m.row === selected.row) : [];
  const bodyH = selected ? selected.h - (selected.row === "floor" ? PLINTH : 0) : 0;
  const setDrawers = (n: number) => selected && patch(selected.id, { drawers: n, drawerH: n ? Math.max(LIMITS.drawerH[0], Math.min(selected.drawerH, Math.floor(bodyH / n))) : selected.drawerH });
  const i = STEPS.findIndex((s) => s.id === step);

  return (
    <div className="ed">
      <h1 className="visually-hidden">Projekt: {roomName(design.type)}</h1>
      <div className="ed__stage">
        <div className="ed__tools" role="toolbar" aria-label="Widok i historia">
          <button type="button" onClick={onExit}>Zmień pomieszczenie</button>
          <span className="ed__sp" />
          <button type="button" onClick={() => dispatch({ t: "undo" })} disabled={!h.past.length}>Cofnij</button>
          <button type="button" onClick={() => dispatch({ t: "redo" })} disabled={!h.next.length}>Ponów</button>
        </div>
        <div className="ed__canvas" ref={stage}>
          <canvas ref={canvas} hidden={view !== "3d"} aria-label="Widok 3D projektu. Szafki możesz też wybrać z listy pod spodem." role="img" />
          {view === "rysunek" && <div className="ed__draw"><Elevation design={design} dims label={`Rysunek ściany ${cm(rw)} na ${cm(rh)} cm z wymiarami szafek`} /></div>}
          {gl === "czeka" && view === "3d" && <p className="ed__wait">Wczytuję widok 3D</p>}
        </div>
        <div className="ed__views" role="toolbar" aria-label="Sposób oglądania">
          <button type="button" aria-pressed={view === "3d" && !front} disabled={gl === "brak"} onClick={() => { setView("3d"); setFront(false); scene.current?.frameRoom("bok"); }}>3D</button>
          <button type="button" aria-pressed={view === "3d" && front} disabled={gl === "brak"} onClick={() => { setView("3d"); setFront(true); scene.current?.frameRoom("przod"); }}>Od przodu</button>
          <button type="button" aria-pressed={view === "rysunek"} onClick={() => setView("rysunek")}>Wymiary</button>
          {view === "3d" && <button type="button" aria-pressed={open} onClick={() => setOpen(!open)}>{open ? "Zamknij szafki" : "Otwórz szafki"}</button>}
        </div>
        <ol className="ed__strip" aria-label="Szafki od lewej">
          {order.map((m, k) => (
            <li key={m.id}><button type="button" aria-pressed={m.id === picked} className={issues.some((x) => x.level === "error" && x.moduleId === m.id) ? "is-bad" : ""} onClick={() => pick(m.id === picked ? null : m.id)}>
              <b>{k + 1}. {m.row === "wall" ? "Wisząca" : m.kind === "gap" ? "Przerwa" : m.kind === "desk" ? "Biurko" : m.h > 1300 ? "Wysoka" : "Niska"}</b><span className="num">{cm(m.w)} cm</span></button></li>
          ))}
          <li className="ed__addli"><button type="button" className="ed__add" onClick={() => { setPicked(null); setStep("meble"); setAdding(true); }}>Dodaj szafkę</button></li>
        </ol>
      </div>

      <div className="ed__panel">
        <nav className="ed__steps" aria-label="Etapy projektu">
          {STEPS.map((s) => <button key={s.id} type="button" aria-current={step === s.id ? "step" : undefined} onClick={() => { setStep(s.id); if (s.id !== "meble") setPicked(null); }}>{s.name}</button>)}
        </nav>
        <div className="ed__body" ref={panel}>
          {step === "sciana" && (
            <section>
              {uwagi && <div className="ed__note"><b>Szkic AI</b><p>Sprawdź układ. Wymiary potwierdzi pomiar.</p><ul>{uwagi.map((u) => <li key={u}>{u}</li>)}</ul></div>}
              {ustalone.length > 0 && <div className="ed__note">{ustalone.map((x) => <p key={x}>{x}</p>)}</div>}
              <h2>Wymiary ściany</h2>
              <p className="hint">Zmierz w dwóch lub trzech miejscach i wpisz najmniejszy wynik. Dokładny pomiar zrobimy sami.</p>
              <NumberField label="Szerokość" value={design.room.w} limits={LIMITS.roomW} step={50} onChange={(w) => setRoom({ w })} />
              <NumberField label="Wysokość" value={design.room.h} limits={LIMITS.roomH} step={50} onChange={(v) => setRoom({ h: v })} />
              <NumberField label="Głębokość pokoju" value={design.room.d} limits={LIMITS.roomD} step={50} onChange={(d) => setRoom({ d })} />
              <label className="check"><input type="checkbox" checked={auto} onChange={(e) => { setAuto(e.target.checked); if (e.target.checked) set(design, undefined, true); }} /><span>Dopasowuj szafki do szerokości ściany</span></label>
            </section>
          )}

          {step === "meble" && !selected && (
            <section>
              <h2>{adding ? "Co dodać?" : "Szafki"}</h2>
              <p className="hint">{adding ? "Nowa szafka stanie na końcu rzędu." : "Kliknij szafkę na rysunku, żeby ją zmienić, albo dodaj nową."}</p>
              <ul className="blocks">{BLOCKS.filter((b) => !b.for || b.for.includes(design.type)).map((b) => <li key={b.id}><button type="button" onClick={() => add(b.id)}><BlockPic design={design} id={b.id} /><span>{b.name}</span></button></li>)}</ul>
            </section>
          )}

          {step === "meble" && selected && (
            <section>
              <h2>Szafka {nr}</h2>
              <p className="hint">{describeModule(selected)}</p>
              <NumberField label="Szerokość" value={selected.w} limits={LIMITS.w} onChange={(w) => patch(selected.id, { w })} />
              {selected.kind !== "gap" && <>
                <NumberField label="Wysokość" value={selected.h} limits={LIMITS.h} onChange={(v) => patch(selected.id, { h: v })} />
                <NumberField label="Głębokość" value={selected.d} limits={LIMITS.d} onChange={(d) => patch(selected.id, { d })} />
              </>}
              {selected.row === "wall" && <NumberField label="Wysokość zawieszenia" value={design.hangAt} limits={LIMITS.hangAt} onChange={(v) => set({ ...design, hangAt: v })} />}
              {selected.kind === "cabinet" && <>
                <Counter label="Szuflady" value={selected.drawers} limits={LIMITS.drawers} onChange={setDrawers} />
                {selected.drawers > 0 && <NumberField label="Wysokość szuflady" value={selected.drawerH} limits={LIMITS.drawerH} onChange={(v) => patch(selected.id, { drawerH: v })} />}
                {selected.equipment !== "oven" && <>
                  <fieldset className="opt"><legend>Drzwi</legend><div className="seg">{([0, 1, 2] as const).map((n) => <label key={n}><input type="radio" name="doors" checked={selected.doors === n} onChange={() => patch(selected.id, { doors: n })} /><span>{n === 0 ? "Brak" : n === 1 ? "Jedne" : "Dwoje"}</span></label>)}</div></fieldset>
                  <Counter label="Półki" value={selected.shelves} limits={LIMITS.shelves} onChange={(n) => patch(selected.id, { shelves: n })} />
                  {selected.h > 1000 && <label className="check"><input type="checkbox" checked={selected.rod} onChange={(e) => patch(selected.id, { rod: e.target.checked })} /><span>Drążek na ubrania</span></label>}
                </>}
                {(selected.doors > 0 || selected.drawers > 0) && (
                  <Swatches label="Kolor tej szafki" name="mod" list={FRONT_DECORS} value={selected.front ?? design.finish.front} onChange={(d) => patch(selected.id, { front: d === design.finish.front ? undefined : d })} />
                )}
              </>}
              <div className="ed__acts">
                <button type="button" onClick={() => move(selected, -1)} disabled={rowOf[0] === selected}>W lewo</button>
                <button type="button" onClick={() => move(selected, 1)} disabled={rowOf[rowOf.length - 1] === selected}>W prawo</button>
                <button type="button" onClick={() => copy(selected)}>Powiel</button>
                <button type="button" className="is-danger" onClick={() => remove(selected.id)}>Usuń</button>
              </div>
            </section>
          )}

          {step === "kolory" && (
            <section>
              <h2>Kolory i uchwyty</h2>
              <p className="hint">Kolory są orientacyjne. Konkretny dekor wybierzemy razem.</p>
              <Swatches label="Fronty" name="front" list={FRONT_DECORS} value={design.finish.front} onChange={(front) => setFinish({ front })} />
              <Swatches label="Korpusy" name="body" list={BODY_DECORS} value={design.finish.body} onChange={(body) => setFinish({ body })} />
              {design.modules.some((m) => m.row === "floor" && m.kind !== "gap" && m.h <= WORKTOP_MAX_H) && <Swatches label="Blat" name="top" list={TOP_DECORS} value={design.finish.worktop} onChange={(worktop) => setFinish({ worktop })} />}
              <fieldset className="opt"><legend>Uchwyty</legend><div className="seg">{HANDLES.map((x) => <label key={x.id}><input type="radio" name="handle" checked={design.finish.handle === x.id} onChange={() => setFinish({ handle: x.id })} /><span>{x.name}</span></label>)}</div></fieldset>
            </section>
          )}

          {step === "wycena" && (
            <section>
              <h2>Wyślij do wyceny</h2>
              <p className="hint">Do wiadomości dołączymy projekt, jego obraz i zestawienie. To zapytanie, a nie zamówienie.</p>
              <dl className="sum">
                <div><dt>Ściana</dt><dd className="num">{cm(rw)} × {cm(rh)} cm</dd></div>
                <div><dt>Szafki</dt><dd className="num">{design.modules.filter((m) => m.kind !== "gap").length}</dd></div>
                <div><dt>Szuflady</dt><dd className="num">{spec.slides}</dd></div>
                <div><dt>Płyta i fronty</dt><dd className="num">{cm((spec.boardM2 + spec.frontM2) * 10)} m²</dd></div>
              </dl>
              {CENNIK.pokazuj && <fieldset className="opt"><legend>Standard</legend><div className="levels">{STANDARDY.map((x) => { const c = wycenaProjektu(design, x.id, vat); return <label key={x.id}><input type="radio" name="standard" checked={x.id === standard} onChange={() => setStandard(x.id)} /><span><b>{x.nazwa}</b>{c && <em>{zakresTekst(c)}</em>}<small>{x.opis}</small></span></label>; })}</div>
                <p className="hint">Brutto z VAT {vat}% i montażem. Cena jest policzona z szafek, a nie z metra ściany, więc może się trochę różnić od kalkulatora. {OPIS_WYNIKU}</p>{ustalone.map((x) => <p className="hint" key={x}>{x}</p>)}</fieldset>}
              <details className="more"><summary>Pobierz projekt do CAD, druku lub Excela</summary>
                <ul className="files2">
                  <li><span>Rysunek DXF<small>AutoCAD, LibreCAD, wymiary w mm</small></span><button type="button" onClick={() => plik(toDxf(design), "application/dxf", `${nazwaPliku(design)}.dxf`)}>Pobierz</button></li>
                  <li><span>Bryła DAE<small>SketchUp, Sweet Home 3D</small></span><button type="button" onClick={() => plik(toDae(design), "model/vnd.collada+xml", `${nazwaPliku(design)}.dae`)}>Pobierz</button></li>
                  <li><span>Bryła OBJ<small>PRO100, Fusion, Blender, jednostka mm</small></span><button type="button" onClick={() => plik(toObj(design), "model/obj", `${nazwaPliku(design)}.obj`)}>Pobierz</button></li>
                  <li><span>Karta do druku lub PDF<small>Rysunek z wymiarami i lista szafek</small></span><button type="button" onClick={() => { zdarzenie("projekt_eksport", { format: "druk" }); print(); }}>Drukuj</button></li>
                  <li><span>Lista formatek<small>Arkusz CSV do Excela</small></span><button type="button" onClick={() => plik(specToCsv(design), "text/csv", `formatki-${nazwaPliku(design)}.csv`)}>Pobierz</button></li>
                  <li><span>Obraz JPG<small>Widok 3D z ekranu</small></span><button type="button" onClick={async () => { const o = await scene.current?.snapshot(); if (o) download(o, `${nazwaPliku(design)}.jpg`); }} disabled={gl !== "jest" || view !== "3d"}>Pobierz</button></li>
                  <li><span>Plik projektu<small>Otworzysz go później na tej stronie</small></span><button type="button" onClick={() => plik(JSON.stringify(design, null, 1), "application/json", `${nazwaPliku(design)}.json`)}>Pobierz</button></li>
                </ul>
              </details>
              <details className="more"><summary>Lista formatek</summary>
                <p className="hint">Wstępnie, bez luzów montażowych. Nie zamawiaj cięcia na tej podstawie.</p>
                <div className="tbl"><table><thead><tr><th scope="col">Element</th><th scope="col">Wymiar w mm</th><th scope="col">Szt.</th></tr></thead>
                  <tbody>{spec.boards.map((b, k) => <tr key={k}><td>{b.name}<small>{b.decor}</small></td><td className="num">{b.a} × {b.b} × {b.t}</td><td className="num">{b.qty}</td></tr>)}</tbody></table></div>
              </details>
              <button type="button" className="link linkish" onClick={share}>Skopiuj link do projektu</button>
              {errors.length > 0 && <p className="hint">W projekcie jest coś do poprawy. Możesz go wysłać mimo to, sprawdzimy.</p>}
            </section>
          )}
          {/* Formularz zostaje w tle, żeby powrót do szafek nie kasował wpisanych danych. */}
          <div hidden={step !== "wycena"}>
              <QuoteForm attach={attach} kontekst={[cena && `Standard: ${nazwaSt}\nKlient widział: ${zakresTekst(cena)} brutto z montażem, VAT ${vat}%`, ...ustalone].filter(Boolean).join("\n") || undefined} stalaKategoria kategoria={service.kategoria} sprawy={["Wycena", "Poprawki w projekcie"]} submit="Wyślij projekt do wyceny" placeholder="Co jest dla Ciebie ważne? Gdzie są gniazdka, rury, skosy? Na kiedy meble są potrzebne?" />
          </div>
        </div>

        {step !== "wycena" && (
          <div className="ed__foot">
            {cena && <div className="ed__price"><span className="price" aria-live="polite">{zakresTekst(cena)}</span><button type="button" className="linkish link" onClick={() => { setPicked(null); setStep("wycena"); }}>Standard {nazwaSt}</button></div>}
            <div className="ed__issues" aria-live="polite">
              {(errors.length ? errors : issues).slice(0, 1).map((x) => <p key={x.text} className={x.level === "error" ? "is-bad" : ""}>{x.text} {x.moduleId && x.moduleId !== picked && <button type="button" onClick={() => pick(x.moduleId!)}>Pokaż</button>}</p>)}
            </div>
            {selected ? <button type="button" className="btn btn--quiet" onClick={() => setPicked(null)}>Gotowe</button>
              : <button type="button" className="btn" onClick={() => setStep(STEPS[i + 1].id)}>Dalej: {STEPS[i + 1].name.toLowerCase()}</button>}
          </div>
        )}
      </div>
      <div className="sheet" aria-hidden="true">
        <h2>{roomName(design.type)}, ściana {cm(rw)} × {cm(rh)} cm</h2>
        <Elevation design={design} dims label="" />
        <table><thead><tr><th>Nr</th><th>Szer. × wys. × gł. w cm</th><th>Zawartość</th></tr></thead><tbody>{order.map((m, k) => <tr key={m.id}><td>{k + 1}</td><td>{cm(m.w)} × {cm(m.h)} × {cm(m.d)}</td><td>{m.row === "wall" ? "Wisząca. " : ""}{describeModule(m)}</td></tr>)}</tbody></table>
        {cena && <p>Orientacyjnie {zakresTekst(cena)}, standard {nazwaSt}. {OPIS_WYNIKU}</p>}
        <p>{FIRMA.nazwa}, {FIRMA.adres}, {FIRMA.miasto}, tel. {FIRMA.telefony[0].label}. Projekt wstępny, wymiary sprawdzamy podczas pomiaru.</p>
      </div>
      <p className={`toast${say ? " is-on" : ""}`} role="status">{say}</p>
    </div>
  );
}

function Swatches({ label, name, list, value, onChange }: { label: string; name: string; list: DecorId[]; value: DecorId; onChange: (d: DecorId) => void }) {
  return (
    <fieldset className="opt"><legend>{label}: <span>{DECORS[value].name}</span></legend>
      <div className="swatches">{list.map((d) => <label key={d} title={DECORS[d].name}><input type="radio" name={name} checked={d === value} onChange={() => onChange(d)} /><i style={{ background: DECORS[d].hex }} /><span className="visually-hidden">{DECORS[d].name}</span></label>)}</div>
    </fieldset>
  );
}

/** Miniatura bloku rysowana z tego samego modelu co cały projekt. */
function BlockPic({ design, id }: { design: Design; id: string }) {
  const m = BLOCKS.find((b) => b.id === id)!.make(design);
  if (m.kind === "gap") return <i className="blocks__gap" />;
  return <Elevation crop label="" design={{ ...design, hangAt: 0, room: { ...design.room, w: m.w }, modules: [m] }} />;
}
