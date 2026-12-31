"use client";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { FIRMA } from "@/content/firma";
import { USLUGI } from "@/content/oferta";
import { MIASTA, STREFY } from "@/content/miasta";
import { skadPrzyszedl, zdarzenie } from "@/lib/zdarzenia";
import { FILE_TYPES, acceptFiles, send, validate, type Errors, type Fields, type SendResult } from "@/lib/wyslij";

export const SPRAWY = ["Wycena", "Poprawki w projekcie", "Pomiar", "Pytanie"] as const;
const size = (n: number) => (n > 1e6 ? `${(n / 1e6).toFixed(1).replace(".", ",")} MB` : `${Math.max(1, Math.round(n / 1e3))} KB`);

interface Props {
  sprawa?: (typeof SPRAWY)[number];
  sprawy?: readonly (typeof SPRAWY)[number][];
  kategoria?: string;
  placeholder?: string;
  submit?: string;
  filesFirst?: boolean;
  /** Podpis i podpowiedź pola plików, gdy prosimy o coś konkretnego. */
  pliki?: { label: string; hint: string };
  /** Temat wynika ze strony, więc nie pytamy o niego drugi raz. */
  stalaKategoria?: boolean;
  /** Dopisek dla biura: wynik kalkulatora albo wybrane pory. */
  kontekst?: string;
  /** Opis nie jest wymagany, bo wszystko ważne jest w kontekście. */
  opcjonalnyOpis?: boolean;
  /** Projekt z konfiguratora dołączany w chwili wysyłki. */
  attach?: () => Promise<{ tekst: string; dane: string; obraz: Blob | null }>;
  /** Plik projektu z tej strony można otworzyć zamiast wysyłać. */
  onProjectFile?: (f: File) => Promise<boolean>;
}

export function QuoteForm({ sprawa = "Wycena", sprawy = SPRAWY, kategoria = "", placeholder = "Na przykład: szafa we wnęce w przedpokoju, 2,4 m szerokości, z miejscem na odkurzacz.", submit = "Wyślij wiadomość", filesFirst = false, pliki, stalaKategoria = false, kontekst, opcjonalnyOpis = false, attach, onProjectFile }: Props) {
  const id = useId();
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLDivElement>(null);
  const [f, setF] = useState<Fields>({ sprawa, kategoria, imie: "", telefon: "", email: "", miejscowosc: "", tresc: "" });
  const [files, setFiles] = useState<File[]>([]);
  const filesNow = useRef(files);
  filesNow.current = files;
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);
  const [over, setOver] = useState(false);
  const [result, setResult] = useState<SendResult | null>(null);
  const [message, setMessage] = useState("");

  const set = <K extends keyof Fields>(k: K, v: Fields[K]) => { setF((o) => ({ ...o, [k]: v })); setErrors((e) => ({ ...e, [k]: undefined })); };
  const add = async (list: File[]) => {
    const rest: File[] = [];
    for (const x of list) if (!(onProjectFile && x.name.toLowerCase().endsWith(".json") && (await onProjectFile(x)))) rest.push(x);
    const r = acceptFiles(filesNow.current, rest);
    setFiles(r.files);
    setErrors((e) => ({ ...e, pliki: r.error }));
  };
  // Inny mebel w kalkulatorze zmienia temat, a reszta formularza zostaje.
  useEffect(() => { setF((o) => ({ ...o, kategoria })); }, [kategoria]);
  const addNow = useRef(add);
  addNow.current = add;

  // Zrzut ekranu można wkleić (Ctrl+V) w dowolnym miejscu strony.
  useEffect(() => {
    const paste = (e: ClipboardEvent) => {
      const got = [...(e.clipboardData?.files ?? [])];
      if (!got.length || !form.current?.offsetParent) return;
      e.preventDefault();
      addNow.current(got.map((x) => (/^image\.\w+$/.test(x.name) ? new File([x], `wklejony-obraz-${filesNow.current.length + 1}.${x.name.split(".").pop()}`, { type: x.type }) : x)));
    };
    document.addEventListener("paste", paste);
    return () => document.removeEventListener("paste", paste);
  }, []);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    const errs = validate(f, !!attach || opcjonalnyOpis || files.length > 0);
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) { form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus(); return; }
    setBusy(true);
    setResult(null);
    const project = attach ? await attach() : null;
    const extra: Record<string, string | File> = { kontekst: [kontekst, skadPrzyszedl(), `Wysłano z: ${location.pathname}`].filter(Boolean).join("\n\n") };
    if (project) {
      extra.projekt_opis = project.tekst;
      extra.projekt_dane = project.dane;
      if (project.obraz) extra.projekt_obraz = new File([project.obraz], "projekt.jpg", { type: "image/jpeg" });
    }
    setMessage([`Sprawa: ${f.sprawa}`, `Kategoria: ${f.kategoria}`, `Imię: ${f.imie}`, f.telefon && `Telefon: ${f.telefon}`, f.miejscowosc && `Miejscowość: ${f.miejscowosc}`, "", f.tresc, kontekst && `\n${kontekst}`, project && `\n${project.tekst}`].filter(Boolean).join("\n"));
    const r = await send(f, files, extra);
    setBusy(false);
    setResult(r);
    if (r.ok) zdarzenie("formularz_wyslany", { sprawa: f.sprawa, kategoria: f.kategoria });
    if (r.ok) requestAnimationFrame(() => done.current?.focus());
  };

  const miasto = MIASTA.find((m) => m.nazwa.toLowerCase() === f.miejscowosc.trim().toLowerCase());

  if (result?.ok) return (
    <div className="sent" ref={done} tabIndex={-1} role="status">
      <h2>Mamy to. Numer zapytania: {result.nr}</h2>
      <p>Odezwiemy się {f.telefon ? `pod numerem ${f.telefon}` : `na adres ${f.email}`}. Biuro jest czynne: {FIRMA.godziny}.</p>
      {f.sprawa !== "Pomiar" && miasto?.strefa !== "C" && <p>Możesz od razu wskazać pasujące terminy, wtedy oddzwonimy z konkretną propozycją.</p>}
      <div className="actions">{f.sprawa !== "Pomiar" && miasto?.strefa !== "C" && <Link className="btn" href="/umow-pomiar/">Wskaż terminy pomiaru</Link>}
      <button type="button" className="btn btn--quiet" onClick={() => { setResult(null); setFiles([]); setF((o) => ({ ...o, tresc: "" })); }}>Napisz kolejną wiadomość</button></div>
    </div>
  );

  const err = (k: keyof Errors) => errors[k] && <span className="field__err" id={`${id}-${k}-e`}>{errors[k]}</span>;
  const bind = (k: "imie" | "telefon" | "email" | "miejscowosc" | "tresc" | "kategoria") => ({
    id: `${id}-${k}`, name: k, value: f[k], "aria-invalid": !!errors[k], "aria-describedby": [errors[k] && `${id}-${k}-e`, (k === "telefon" || k === "email") && `${id}-kontakt`].filter(Boolean).join(" ") || undefined,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => set(k, e.target.value),
  });

  const filesBlock = (
    <div className="field field--wide">
      <span className="field__label" id={`${id}-pl`}>{pliki?.label ?? (filesFirst ? "Pliki projektu" : "Zdjęcia, rysunki, projekt")}</span>
      <div className={`drop${over ? " is-over" : ""}${filesFirst ? " drop--big" : ""}`}
        onDragOver={(e) => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); setOver(false); add([...e.dataTransfer.files]); }}>
        <label className="btn btn--quiet btn--small">Wybierz pliki
          <input className="visually-hidden" type="file" multiple accept={FILE_TYPES.map((x) => `.${x}`).join(",")} aria-describedby={`${id}-ph`} onChange={(e) => { add([...(e.target.files ?? [])]); e.target.value = ""; }} />
        </label>
        <p id={`${id}-ph`}><span className="mysz">Przeciągnij je tutaj albo wklej zrzut ekranu (Ctrl+V). </span>{pliki?.hint ?? "PDF, zdjęcia, DWG, DXF, SKP, OBJ, IFC lub STEP, razem do 10 MB."}</p>
      </div>
      {err("pliki")}
      {files.length > 0 && (
        <ul className="files">
          {files.map((x) => <li key={x.name + x.size}><span>{x.name}</span><small>{size(x.size)}</small><button type="button" onClick={() => setFiles(files.filter((y) => y !== x))} aria-label={`Usuń plik ${x.name}`}>Usuń</button></li>)}
        </ul>
      )}
    </div>
  );

  return (
    <form className="form" ref={form} onSubmit={onSubmit} noValidate>
      {sprawy.length > 1 && <fieldset className="field field--wide seg-wrap">
        <legend className="field__label">Czego potrzebujesz?</legend>
        <div className="seg">{sprawy.map((s) => <label key={s}><input type="radio" name="sprawa" checked={f.sprawa === s} onChange={() => set("sprawa", s)} /><span>{s}</span></label>)}</div>
      </fieldset>}
      {filesFirst && filesBlock}
      {!stalaKategoria && <div className="field field--wide"><label htmlFor={`${id}-kategoria`}>Czego dotyczy?</label>
        <select {...bind("kategoria")}><option value="">Wybierz z listy</option>{USLUGI.map((u) => <option key={u.slug}>{u.kategoria}</option>)}</select>{err("kategoria")}</div>}
      <div className="field"><label htmlFor={`${id}-imie`}>Imię</label><input {...bind("imie")} autoComplete="given-name" />{err("imie")}</div>
      <div className="field"><label htmlFor={`${id}-miejscowosc`}>Miejscowość <small>opcjonalnie</small></label><input {...bind("miejscowosc")} autoComplete="address-level2" list={`${id}-m`} /><datalist id={`${id}-m`}>{MIASTA.map((m) => <option key={m.nazwa} value={m.nazwa} />)}</datalist>{miasto && miasto.km > 0 && <span className="field__hint">Około {miasto.km} km od Sierpca. {STREFY[miasto.strefa]}</span>}{err("miejscowosc")}</div>
      <p className="field--wide field__hint" id={`${id}-kontakt`}>Podaj telefon albo e-mail. Wystarczy jedno.</p>
      <div className="field"><label htmlFor={`${id}-telefon`}>Telefon</label><input {...bind("telefon")} type="tel" autoComplete="tel" />{err("telefon")}</div>
      <div className="field"><label htmlFor={`${id}-email`}>E-mail</label><input {...bind("email")} type="email" autoComplete="email" />{err("email")}</div>
      <div className="field field--wide"><label htmlFor={`${id}-tresc`}>{f.sprawa === "Poprawki w projekcie" ? "Co poprawić?" : opcjonalnyOpis ? "Co jeszcze warto wiedzieć" : attach || filesFirst ? "Uwagi do projektu" : "Opisz, co ma powstać"}{(attach || filesFirst || opcjonalnyOpis) && f.sprawa !== "Poprawki w projekcie" && <small> opcjonalnie</small>}</label><textarea {...bind("tresc")} rows={5} maxLength={5000} placeholder={placeholder} />{err("tresc")}</div>
      {!filesFirst && filesBlock}
      <div className="field field--wide">
        <p className="form__info">Dane wykorzysta {FIRMA.firma}, żeby odpowiedzieć i przygotować wycenę. Możesz je zobaczyć, poprawić lub usunąć. Szczegóły: <Link href="/polityka-prywatnosci/">polityka prywatności</Link>.</p>
      </div>
      <div className="field field--wide form__end"><button className="btn" type="submit" aria-busy={busy}>{busy ? "Wysyłam" : submit}</button></div>
      <div className="field--wide" aria-live="assertive">
        {result && !result.ok && (
          <div className="fail">
            <b>{result.reason === "preview" ? "To podgląd strony: nic nie zostało wysłane." : "Wiadomość nie została wysłana."}</b>
            <p>{result.reason === "preview" ? "Formularz zacznie działać po wgraniu strony na serwer z PHP." : result.reason === "network" ? "Wygląda na brak połączenia. Twoje dane są nadal w formularzu, spróbuj ponownie." : result.message ?? "Coś nie zadziałało po naszej stronie. Dane są nadal w formularzu."}</p>
            <p>Możesz też <a href={`mailto:${FIRMA.email}?subject=${encodeURIComponent(`${f.sprawa}: ${f.kategoria}`)}&body=${encodeURIComponent(message.slice(0, 1500))}`}>wysłać to ze swojej poczty</a> albo zadzwonić: <a href={FIRMA.telefony[0].href}>{FIRMA.telefony[0].label}</a>.</p>
          </div>
        )}
      </div>
    </form>
  );
}
