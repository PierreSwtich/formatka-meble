"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { INTEGRACJE } from "@/content/integracje";
import { USLUGI } from "@/content/oferta";
import { NumberField } from "@/components/NumberField";
import { QuoteForm } from "@/components/QuoteForm";
import { DEFAULT_ROOM } from "@/lib/projekt/templates";
import { ROOM_TYPES, cm, roomName, type Design, type RoomType } from "@/lib/projekt/model";
import { zeSzkicu } from "@/lib/projekt/store";
import { zdarzenie } from "@/lib/zdarzenia";

/** Zmniejsza zdjęcie i zapisuje od nowa, więc znikają dane EXIF razem z lokalizacją. */
async function przygotuj(f: File): Promise<Blob> {
  const b = await createImageBitmap(f), k = Math.min(1, 1568 / Math.max(b.width, b.height));
  const c = document.createElement("canvas");
  c.width = Math.round(b.width * k); c.height = Math.round(b.height * k);
  c.getContext("2d")!.drawImage(b, 0, 0, c.width, c.height);
  b.close();
  return new Promise((ok, zle) => c.toBlob((x) => (x ? ok(x) : zle(new Error("canvas"))), "image/jpeg", 0.85));
}

export function ZeZdjecia({ onBack, onSzkic }: { onBack: () => void; onSzkic: (d: Design, uwagi: string[]) => void }) {
  const [typ, setTyp] = useState<RoomType>("kuchnia");
  const [w, setW] = useState(DEFAULT_ROOM.kuchnia.w);
  const [h, setH] = useState(DEFAULT_ROOM.kuchnia.h);
  const [foto, setFoto] = useState<{ blob: Blob; url: string } | null>(null);
  const [zyczenia, setZyczenia] = useState("");
  const [zgoda, setZgoda] = useState(false);
  const [czeka, setCzeka] = useState(false);
  const [blad, setBlad] = useState("");
  const anuluj = useRef<AbortController | null>(null);
  useEffect(() => () => anuluj.current?.abort(), []);
  useEffect(() => () => { if (foto) URL.revokeObjectURL(foto.url); }, [foto]);

  const usluga = USLUGI.find((u) => u.typ === typ || (typ === "garderoba" && u.typ === "szafa")) ?? USLUGI[USLUGI.length - 1];
  const wybierz = async (f?: File) => {
    if (!f) return;
    setBlad("");
    try { const blob = await przygotuj(f); setFoto({ blob, url: URL.createObjectURL(blob) }); }
    catch { setBlad("Tego zdjęcia nie da się tu otworzyć. Zapisz je jako JPG albo wyślij do projektanta."); }
  };
  const szkic = async () => {
    if (!foto) return setBlad("Najpierw dodaj zdjęcie.");
    if (!zgoda) return setBlad("Zaznacz zgodę na wysłanie zdjęcia.");
    setBlad(""); setCzeka(true);
    const body = new FormData();
    body.append("zdjecie", foto.blob, "sciana.jpg");
    for (const [k, v] of Object.entries({ typ, szerokosc: String(w), wysokosc: String(h), zyczenia, zgoda: "1" })) body.append(k, v);
    anuluj.current = new AbortController();
    try {
      const r = await fetch("/api/szkic-ai.php", { method: "POST", body, signal: anuluj.current.signal });
      const j = await r.json().catch(() => null) as { ok?: boolean; blad?: string; uwagi?: unknown } | null;
      const d = j?.ok ? zeSzkicu(j, typ, { ...DEFAULT_ROOM[typ], w, h }) : null;
      zdarzenie("zdjecie_szkic", { wynik: d ? "ok" : "blad" });
      if (d) return onSzkic(d, Array.isArray(j?.uwagi) ? j.uwagi.filter((x): x is string => typeof x === "string") : []);
      setBlad(j?.blad ?? "Szkic się nie udał. Wyślij zdjęcie do projektanta, a przygotuje układ.");
    } catch { if (!anuluj.current?.signal.aborted) setBlad("Brak połączenia. Spróbuj ponownie."); }
    setCzeka(false);
  };

  return (
    <div className="container page upload">
      <div className="page__head">
        <h1>Zacznij od zdjęcia</h1>
        <p className="lead">{INTEGRACJE.szkicAi ? "Podaj wymiary ściany i dodaj zdjęcie. Po chwili dostaniesz pierwszy układ szafek, który zmienisz w 3D." : "Podaj wymiary ściany i dodaj zdjęcie. Projektant przygotuje pierwszy układ szafek i odeśle go do Ciebie."}</p>
        <ul className="legal"><li>Stań na wprost, tak żeby było widać całą ścianę</li><li>Zostaw w kadrze okna, gniazdka i rury</li><li>Nie fotografuj osób, dokumentów ani ekranów</li></ul>
        <button type="button" className="link linkish" onClick={onBack}>Wolę wybrać gotowy układ</button>
      </div>
      <div className="form">
        <div className="field field--wide"><label htmlFor="zz-typ">Co ma tu stanąć?</label>
          <select id="zz-typ" value={typ} onChange={(e) => { const t = e.target.value as RoomType; setTyp(t); setW(DEFAULT_ROOM[t].w); setH(DEFAULT_ROOM[t].h); }}>{ROOM_TYPES.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}</select></div>
        <div className="field--wide"><NumberField label="Szerokość ściany" value={w} limits={[600, 8000]} step={50} onChange={setW} /></div>
        <div className="field--wide"><NumberField label="Wysokość ściany" value={h} limits={[1500, 4000]} step={50} onChange={setH} /></div>
        {INTEGRACJE.szkicAi ? <>
          <div className="field field--wide shot">
            {foto && <img src={foto.url} alt="Twoje zdjęcie ściany" />}
            <div className="drop"><label className="btn btn--quiet btn--small">{foto ? "Zmień zdjęcie" : "Dodaj zdjęcie"}<input className="visually-hidden" type="file" accept="image/*" onChange={(e) => { wybierz(e.target.files?.[0]); e.target.value = ""; }} /></label><p>Zdjęcie zmniejszymy na Twoim urządzeniu i usuniemy z niego lokalizację.</p></div>
          </div>
          <div className="field field--wide"><label htmlFor="zz-z">Czego potrzebujesz? <small>opcjonalnie</small></label><textarea id="zz-z" rows={3} maxLength={600} value={zyczenia} onChange={(e) => setZyczenia(e.target.value)} placeholder="Na przykład: dużo szuflad, lodówka wolnostojąca po lewej" /></div>
          <label className="check field--wide"><input type="checkbox" checked={zgoda} onChange={(e) => { setZgoda(e.target.checked); setBlad(""); }} /><span>Zgadzam się na wysłanie zdjęcia do firmy Anthropic (USA), która przygotuje szkic przez AI. Formatka go nie zapisuje, a Anthropic może przechowywać przesłane dane do 30 dni. <Link href="/polityka-prywatnosci/">Szczegóły</Link></span></label>
          <div className="field field--wide" aria-live="polite">{blad && <p className="fail">{blad}</p>}{czeka && <p className="field__hint">Oglądamy ścianę i układamy szafki. To może potrwać do minuty.</p>}</div>
          <div className="field field--wide"><div className="actions"><button type="button" className="btn" onClick={szkic} disabled={czeka} aria-busy={czeka}>{czeka ? "Przygotowuję szkic" : "Przygotuj szkic"}</button><Link className="link" href="/projektuj/?start=plik" prefetch={false} onClick={(e) => { e.preventDefault(); location.assign("/projektuj/?start=plik"); }}>Wyślij zdjęcie do projektanta</Link></div></div>
        </> : <div className="field field--wide"><QuoteForm filesFirst stalaKategoria pliki={{ label: "Zdjęcie ściany", hint: "JPG, PNG lub HEIC, razem do 10 MB." }} opcjonalnyOpis kategoria={usluga.kategoria} sprawy={["Wycena"]} submit="Wyślij do projektanta" kontekst={`Prośba o szkic ze zdjęcia: ${roomName(typ)}, ściana ${cm(w)} × ${cm(h)} cm`} placeholder="Na przykład: dużo szuflad, lodówka wolnostojąca po lewej." /></div>}
      </div>
    </div>
  );
}
