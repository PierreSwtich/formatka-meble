import { describe, expect, it } from "vitest";
import { MAX_FILES, acceptFiles, validate, type Fields } from "../lib/wyslij";
const ok: Fields = { sprawa: "Wycena", kategoria: "Meble kuchenne", imie: "Jan", telefon: "663 448 666", email: "", miejscowosc: "", tresc: "Szafa we wnęce w przedpokoju" };
describe("formularz", () => {
  it("przyjmuje poprawne dane, sam telefon albo sam e-mail", () => {
    expect(validate(ok)).toEqual({});
    expect(validate({ ...ok, telefon: "", email: "jan@poczta.pl" })).toEqual({});
  });
  it("wskazuje braki", () => {
    expect(Object.keys(validate({ ...ok, imie: "", telefon: "", tresc: "", kategoria: "" })).sort()).toEqual(["imie", "kategoria", "telefon", "tresc"]);
    expect(validate({ ...ok, telefon: "123" }).telefon).toBeTruthy();
    expect(validate({ ...ok, email: "jan@" }).email).toBeTruthy();
  });
  it("opis jest opcjonalny przy dołączonym projekcie", () => expect(validate({ ...ok, tresc: "" }, true)).toEqual({}));
  it("pilnuje typu, liczby i rozmiaru plików", () => {
    const f = (n: string, s = 10) => new File([new Uint8Array(s)], n);
    expect(acceptFiles([], [f("wirus.exe")])).toMatchObject({ files: [], error: expect.stringContaining("wirus.exe") });
    expect(acceptFiles([], Array.from({ length: 12 }, (_, i) => f(`${i}.jpg`))).files.length).toBe(MAX_FILES);
    expect(acceptFiles([f("a.pdf", 9e6)], [f("b.pdf", 3e6)]).files.length).toBe(1);
  });
});
