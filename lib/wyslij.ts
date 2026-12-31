/** Wspólne zasady formularza. Te same limity sprawdza public/api/zapytanie.php. */
export const ENDPOINT = "/api/zapytanie.php";
export const MAX_FILES = 8;
export const MAX_BYTES = 10 * 1024 * 1024;
export const FILE_TYPES = ["jpg", "jpeg", "png", "webp", "heic", "pdf", "dwg", "dxf", "skp", "obj", "glb", "ifc", "step", "formatka", "json", "zip"];

export interface Fields { sprawa: string; kategoria: string; imie: string; telefon: string; email: string; miejscowosc: string; tresc: string }
export type Errors = Partial<Record<keyof Fields | "pliki", string>>;

/** Opis można pominąć, gdy dołączony jest projekt albo pliki. */
export function validate(f: Fields, hasProject = false): Errors {
  const e: Errors = {};
  if (!f.kategoria) e.kategoria = "Wybierz, czego dotyczy wiadomość.";
  if (f.imie.trim().length < 2) e.imie = "Podaj imię, żebyśmy wiedzieli, z kim rozmawiamy.";
  const tel = f.telefon.replace(/[\s\-()]/g, ""), mail = f.email.trim();
  if (!tel && !mail) e.telefon = "Podaj telefon albo e-mail, inaczej nie odpowiemy.";
  if (tel && !/^(\+|00)?\d{9,13}$/.test(tel)) e.telefon = "Numer powinien mieć co najmniej 9 cyfr.";
  if (mail && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail)) e.email = "Sprawdź adres, na przykład jan@poczta.pl.";
  if (!hasProject && f.tresc.trim().length < 10) e.tresc = "Napisz choć jedno zdanie, czego potrzebujesz.";
  return e;
}

export function acceptFiles(have: File[], added: File[]): { files: File[]; error?: string } {
  const files = [...have];
  let error: string | undefined;
  for (const f of added) {
    const ext = f.name.split(".").pop()?.toLowerCase() ?? "";
    if (!FILE_TYPES.includes(ext)) error = `Pliku „${f.name}” nie możemy przyjąć. Zapisz go jako PDF lub zdjęcie.`;
    else if (files.length >= MAX_FILES) error = `Możesz dodać najwyżej ${MAX_FILES} plików.`;
    else if (files.reduce((s, x) => s + x.size, 0) + f.size > MAX_BYTES) error = `„${f.name}” się nie zmieści: wszystkie pliki razem mogą mieć do 10 MB.`;
    else if (!files.some((x) => x.name === f.name && x.size === f.size)) files.push(f);
  }
  return { files, error };
}

export type SendResult = { ok: true; nr: string } | { ok: false; reason: "preview" | "server" | "network"; message?: string };

/** Sukces tylko wtedy, gdy serwer naprawdę potwierdzi wysłanie. */
export async function send(f: Fields, files: File[], extra: Record<string, string | File>): Promise<SendResult> {
  const body = new FormData();
  for (const [k, v] of Object.entries(f)) body.append(k, v);
  body.append("strona_www", "");
  for (const [k, v] of Object.entries(extra)) body.append(k, v);
  files.forEach((x) => body.append("pliki[]", x, x.name));
  let res: Response;
  try { res = await fetch(ENDPOINT, { method: "POST", body }); } catch { return { ok: false, reason: "network" }; }
  const data = await res.json().catch(() => null) as { ok?: boolean; nr?: string; blad?: string } | null;
  if (data?.ok === true && data.nr) return { ok: true, nr: data.nr };
  if (!data && ["localhost", "127.0.0.1"].includes(location.hostname)) return { ok: false, reason: "preview" };
  return { ok: false, reason: "server", message: data?.blad };
}
