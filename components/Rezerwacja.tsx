"use client";
import { useEffect, useRef, useState } from "react";
import { FIRMA } from "@/content/firma";
import { INTEGRACJE } from "@/content/integracje";
import { zdarzenie } from "@/lib/zdarzenia";
import { QuoteForm } from "./QuoteForm";

const FORMY = ["Pomiar u mnie", "Rozmowa telefoniczna", "Rozmowa wideo"] as const;
const PORY = ["7:00–10:00", "10:00–13:00", "13:00–17:00"] as const;
const { dostawca, adres } = INTEGRACJE.kalendarz;
const NAZWA = { calendly: "Calendly", calcom: "Cal.com", google: "Google" };

/** Dni ustawowo wolne w Polsce, z Wielkanocą liczoną z daty. */
function wolne(d: Date): boolean {
  if (d.getDay() === 0 || d.getDay() === 6) return true;
  const md = `${d.getMonth() + 1}-${d.getDate()}`, y = d.getFullYear();
  if (["1-1", "1-6", "5-1", "5-3", "8-15", "11-1", "11-11", "12-24", "12-25", "12-26"].includes(md)) return true;
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, e = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30;
  const f = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - e - (c % 4)) % 7, g = Math.floor((a + 11 * e + 22 * f) / 451), n = e + f - 7 * g + 114;
  const wielkanoc = new Date(y, Math.floor(n / 31) - 1, (n % 31) + 1);
  return [1, 60].some((k) => { const x = new Date(wielkanoc); x.setDate(x.getDate() + k); return x.toDateString() === d.toDateString(); });
}
export function najblizszeDni(ile: number, od = new Date()): Date[] {
  const out: Date[] = [], d = new Date(od.getFullYear(), od.getMonth(), od.getDate());
  while (out.length < ile) { d.setDate(d.getDate() + 1); if (!wolne(d)) out.push(new Date(d)); }
  return out.slice(0, ile);
}

export function Rezerwacja() {
  return dostawca !== "brak" && adres ? <Kalendarz /> : <Prosba />;
}

function Prosba() {
  const [forma, setForma] = useState<(typeof FORMY)[number]>("Pomiar u mnie");
  const [dni, setDni] = useState<Date[]>([]);
  const [wybrane, setWybrane] = useState<string[]>([]);
  const [pory, setPory] = useState<string[]>([]);
  const zgloszone = useRef(false);
  useEffect(() => setDni(najblizszeDni(10)), []); // data zależy od dnia wizyty, nie od dnia budowania strony
  const przelacz = (l: string[], v: string) => (l.includes(v) ? l.filter((x) => x !== v) : [...l, v]);
  const kontekst = [`Rodzaj spotkania: ${forma}`, `Pasujące dni: ${wybrane.join(", ") || "dowolne"}`, `Pasujące pory: ${pory.join(", ") || "dowolne"}`].join("\n");
  return (
    <div className="calc__q">
      <div style={{ display: "contents" }} onChange={() => { if (!zgloszone.current) { zgloszone.current = true; zdarzenie("termin_wybrany", { forma }); } }}>
      <fieldset className="field"><legend className="field__label">Jak się spotkamy?</legend><div className="seg">{FORMY.map((x) => <label key={x}><input type="radio" name="forma" checked={x === forma} onChange={() => setForma(x)} /><span>{x}</span></label>)}</div></fieldset>
      <fieldset className="field"><legend className="field__label">Które dni Ci pasują? Zaznacz kilka</legend>
        <div className="seg days">{dni.map((d) => { const v = d.toLocaleDateString("pl-PL", { weekday: "short", day: "numeric", month: "short" }); return <label key={v}><input type="checkbox" checked={wybrane.includes(v)} onChange={() => setWybrane(przelacz(wybrane, v))} /><span><small>{d.toLocaleDateString("pl-PL", { weekday: "long" })}</small><b>{d.toLocaleDateString("pl-PL", { day: "numeric", month: "short" })}</b></span></label>; })}</div></fieldset>
      <fieldset className="field"><legend className="field__label">O jakiej porze?</legend><div className="seg">{PORY.map((x) => <label key={x}><input type="checkbox" checked={pory.includes(x)} onChange={() => setPory(przelacz(pory, x))} /><span>{x}</span></label>)}</div></fieldset>
      </div>
      <p className="field__hint">To propozycja terminu. Spotkanie jest umówione dopiero, gdy potwierdzimy je telefonicznie.</p>
      <QuoteForm sprawa="Pomiar" sprawy={["Pomiar"]} kontekst={kontekst} opcjonalnyOpis submit="Wyślij propozycję terminu" placeholder="Adres albo dzielnica, piętro, na jakim etapie jest remont." />
    </div>
  );
}

type Cal = { (...a: unknown[]): void; q?: unknown[]; loaded?: boolean; ns?: object };
type Okno = Window & { Calendly?: { initInlineWidget: (o: object) => void }; Cal?: Cal };

/** Zewnętrzny kalendarz ładuje się dopiero po kliknięciu, bo wtedy dostawca dostaje dane gościa. */
function Kalendarz() {
  const [stan, setStan] = useState<"przycisk" | "wczytuje" | "gotowe" | "blad" | "umowione">("przycisk");
  const box = useRef<HTMLDivElement>(null);
  const nazwa = NAZWA[dostawca as keyof typeof NAZWA];

  useEffect(() => {
    const slucham = (e: MessageEvent) => { if (e.origin === "https://calendly.com" && e.data?.event === "calendly.event_scheduled") { zdarzenie("termin_wybrany", { forma: "calendly" }); setStan("umowione"); } };
    addEventListener("message", slucham);
    return () => removeEventListener("message", slucham);
  }, []);

  const pokaz = () => {
    const el = box.current!, w = window as unknown as Okno;
    setStan("wczytuje");
    const czas = setTimeout(() => setStan((s) => (s === "wczytuje" ? "blad" : s)), 8000);
    const jest = () => { clearTimeout(czas); setStan((s) => (s === "wczytuje" ? "gotowe" : s)); };
    const zle = () => { clearTimeout(czas); setStan("blad"); };
    if (dostawca === "calendly") {
      const s = document.createElement("script");
      s.src = "https://assets.calendly.com/assets/external/widget.js";
      s.onload = () => { w.Calendly?.initInlineWidget({ url: adres, parentElement: el, resize: true, utm: { utmSource: "strona", utmCampaign: "pomiar" } }); jest(); };
      s.onerror = zle;
      document.head.append(s);
    } else if (dostawca === "calcom") {
      const cal: Cal = w.Cal ?? Object.assign((...a: unknown[]) => { cal.q!.push(a); }, { q: [] as unknown[], ns: {}, loaded: true });
      w.Cal = cal;
      const s = document.createElement("script");
      s.src = "https://app.cal.com/embed/embed.js"; s.onerror = zle;
      document.head.append(s);
      cal("init", { origin: "https://cal.com" });
      cal("inline", { elementOrSelector: el, calLink: new URL(adres).pathname.slice(1) });
      cal("on", { action: "linkReady", callback: jest });
      cal("on", { action: "linkFailed", callback: zle });
      cal("on", { action: "bookingSuccessfulV2", callback: () => { zdarzenie("termin_wybrany", { forma: "calcom" }); setStan("umowione"); } });
    } else {
      const f = document.createElement("iframe");
      f.className = "cal"; f.title = "Kalendarz wolnych terminów"; f.src = adres; f.onload = jest;
      el.append(f);
    }
  };

  return (
    <div>
      {stan === "umowione" && <div className="sent" role="status"><h2>Termin zapisany</h2><p>Potwierdzenie przyjdzie na podany adres e-mail.</p></div>}
      {(stan === "przycisk" || stan === "blad") && (
        <div className="calgate">
          {stan === "blad" ? <p role="alert">Kalendarz się nie wczytał. Zadzwoń: <a href={FIRMA.telefony[0].href}>{FIRMA.telefony[0].label}</a> albo <a href={adres}>otwórz go w nowej karcie</a>.</p>
            : <><h2>Wybierz wolny termin</h2><button type="button" className="btn" onClick={pokaz}>Pokaż wolne terminy</button><p className="field__hint">Kalendarz dostarcza {nazwa} (USA). Po kliknięciu połączysz się z tym serwisem.</p></>}
        </div>
      )}
      {stan === "wczytuje" && <p role="status">Wczytuję kalendarz</p>}
      <div ref={box} hidden={stan === "przycisk" || stan === "blad"} style={{ minWidth: 0, minHeight: stan === "wczytuje" || stan === "gotowe" ? 700 : 0 }} />
    </div>
  );
}
