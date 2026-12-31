import { describe, expect, it } from "vitest";
import { SZYBKA, STANDARDY, type Mebel } from "../content/cennik";
import { szybkaWycena, wycenaProjektu, zakresTekst } from "../lib/wycena/cena";
import { toDae, toDxf, toObj } from "../lib/projekt/eksport";
import { ROOM_TYPES, check, layout } from "../lib/projekt/model";
import { buildParts } from "../lib/projekt/parts";
import { zeSzkicu } from "../lib/projekt/store";
import { template } from "../lib/projekt/templates";

describe("szybka wycena", () => {
  const k = { mebel: "kuchnia", szer: 3600, standard: "podstawowy", vat: 8 } as const;
  it("liczy metry razy stawka", () => expect(szybkaWycena(k)).toEqual({ od: 8300, do: 11900 }));
  it("VAT 23% podnosi cenę o 13,9%", () => expect(szybkaWycena({ ...k, vat: 23 }).do).toBe(13500));
  it("kuchnia w L dolicza drugą ścianę bez rogu", () => expect(szybkaWycena({ ...k, druga: 2600 }).od).toBe(12900));
  it("przesuwne tylko dla szafy", () => expect(szybkaWycena({ ...k, przesuwne: true })).toEqual(szybkaWycena(k)));
  it("krótka ściana nie schodzi poniżej minimum", () => {
    const z = szybkaWycena({ mebel: "lazienka", szer: 600, standard: "podstawowy", vat: 8 });
    expect(z.od).toBe(2000); expect(z.do).toBeGreaterThan(z.od);
  });
  it("droższy standard zawsze kosztuje więcej", () => {
    for (const m of Object.keys(SZYBKA) as Mebel[]) {
      const p = STANDARDY.map((s) => szybkaWycena({ mebel: m, szer: 3000, standard: s.id, vat: 8 }));
      expect(p[1].od, m).toBeGreaterThan(p[0].od); expect(p[2].od, m).toBeGreaterThan(p[1].od);
    }
  });
  it("zapis kwoty", () => expect(zakresTekst({ od: 8300, do: 11900 })).toBe("8\u00a0300–11\u00a0900\u00a0zł"));
});

describe("wycena projektu z edytora", () => {
  it("kuchnia i szafa mieszczą się w widełkach z badania", () => {
    expect(wycenaProjektu(template("szafa"), "podstawowy")!.od).toBeGreaterThan(4800);
    expect(wycenaProjektu(template("szafa"), "podstawowy")!.do).toBeLessThan(7600);
    const z = wycenaProjektu(template("kuchnia"), "komfort")!;
    expect(z.od).toBeGreaterThan(12000); expect(z.do).toBeLessThan(19500);
  });
  it("kalkulator i edytor pokazują podobną cenę", () => {
    for (const m of Object.keys(SZYBKA) as Mebel[]) {
      const x = SZYBKA[m];
      for (const w of [x.szer[0], 1800, x.start, x.szer[1]]) for (const s of STANDARDY) {
        const q = szybkaWycena({ mebel: m, szer: w, standard: s.id, vat: 8 }), e = wycenaProjektu(template(x.typ, { w, h: 2600, d: 3000 }), s.id)!;
        const r = (e.od + e.do) / (q.od + q.do), opis = `${m} ${w} ${s.id}: ${zakresTekst(q)} i ${zakresTekst(e)}`;
        if (w > x.szer[0]) { expect(r, opis).toBeGreaterThan(0.74); expect(r, opis).toBeLessThan(1.26); } // najmniejszy mebel: koszty stałe zawyżają metr, wystarczy część wspólna
        expect(Math.min(q.do, e.do), opis).toBeGreaterThanOrEqual(Math.max(q.od, e.od));
      }
    }
  });
  it("piekarnik ma 60 cm na każdej ścianie, a układ się mieści", () => {
    for (let w = 1200; w <= 8000; w += 100) {
      const d = template("kuchnia", { w, h: 2600, d: 3000 });
      expect(d.modules.find((m) => m.equipment === "oven")!.w, String(w)).toBe(600);
      expect(check(d).filter((i) => i.level === "error"), String(w)).toEqual([]);
    }
  });
  it("pusty projekt nie ma ceny", () => expect(wycenaProjektu({ ...template("szafa"), modules: [] }, "komfort")).toBeNull());
});

describe("eksport CAD", () => {
  for (const { id } of ROOM_TYPES) it(`${id}: poprawny DXF i OBJ`, () => {
    const d = template(id), dxf = toDxf(d), l = dxf.trimEnd().split("\r\n");
    expect(l.length % 2).toBe(0);
    for (let i = 0; i < l.length; i += 2) expect(l[i]).toMatch(/^\d+$/);
    expect(l.slice(-2)).toEqual(["0", "EOF"]);
    expect(dxf).toMatch(/^[\x00-\x7f]*$/);
    expect(dxf).not.toMatch(/NaN|undefined/);
    expect(dxf).toContain("$INSUNITS\r\n70\r\n4");
    const dae = toDae(d);
    expect(dae).not.toMatch(/NaN|undefined/);
    expect(dae.match(/<geometry /g)!.length).toBe(buildParts(d).parts.length);
    expect(dae).toContain('meter="0.001"');
    const obj = toObj(d), v = obj.match(/^v /gm)!.length;
    expect(v).toBe(buildParts(d).parts.length * 8);
    expect(Math.max(...[...obj.matchAll(/^f (.+)$/gm)].flatMap((m) => m[1].split(" ").map(Number)))).toBe(v);
  });
  it("ściany brył są zwrócone na zewnątrz (dodatnia objętość)", () => {
    const o = toObj(template("wlasny")), v = [...o.matchAll(/^v (.+)$/gm)].map((m) => m[1].split(" ").map(Number));
    let vol = 0;
    for (const m of o.matchAll(/^f (.+)$/gm)) {
      const [a, b, c, d] = m[1].split(" ").map((i) => v[+i - 1]);
      for (const [p, q, r] of [[a, b, c], [a, c, d]]) vol += (p[0] * (q[1] * r[2] - q[2] * r[1]) - p[1] * (q[0] * r[2] - q[2] * r[0]) + p[2] * (q[0] * r[1] - q[1] * r[0])) / 6;
    }
    const real = buildParts(template("wlasny")).parts.reduce((s, p) => s + p.w * p.h * p.d, 0);
    expect(vol / real).toBeCloseTo(1, 3);
  });
});

describe("szkic ze zdjęcia", () => {
  const room = { w: 3000, h: 2500, d: 3000 };
  it("dopasowuje odpowiedź do ściany i limitów", () => {
    const d = zeSzkicu({ front: "kaszmir", szafki: [
      { kind: "cabinet", row: "floor", w: 700, h: 820, d: 560, drawers: 9, drawerH: 400, doors: 0, shelves: 0, rod: false, equipment: "none" },
      { kind: "cabinet", row: "floor", w: 700, h: 9999, d: 560, drawers: 0, drawerH: 200, doors: 2, shelves: 3, rod: false, equipment: "none" },
      { kind: "cabinet", row: "wall", w: 800, h: 2000, d: 330, drawers: 0, drawerH: 200, doors: 2, shelves: 1, rod: false, equipment: "none" },
    ] }, "kuchnia", room)!;
    expect(check(d).filter((i) => i.level === "error")).toEqual([]);
    expect(layout(d).filter((m) => m.row === "floor").reduce((s, m) => s + m.w, 0)).toBeLessThanOrEqual(room.w);
  });
  it("szeroki otwór zostaje w całości wolny", () => {
    const m = { row: "floor", h: 820, d: 560, drawers: 0, drawerH: 200, doors: 2, shelves: 1, rod: false, equipment: "none" };
    const d = zeSzkicu({ front: "kaszmir", szafki: [{ ...m, kind: "gap", w: 2000 }, { ...m, kind: "cabinet", w: 1000 }] }, "kuchnia", room)!;
    expect(d.modules.filter((x) => x.kind === "gap").reduce((s, x) => s + x.w, 0)).toBe(2000);
    expect(d.modules.find((x) => x.kind === "cabinet")!.w).toBe(1000);
  });
  it("odrzuca śmieci", () => { for (const x of [null, {}, { szafki: [] }, { szafki: "x" }]) expect(zeSzkicu(x, "kuchnia", room)).toBeNull(); });
});
