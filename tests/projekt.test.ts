import { describe, expect, it } from "vitest";
import { ROOM_TYPES, check, fitToWall, layout, makeModule, rowSpace, rowWidth, type Design } from "../lib/projekt/model";
import { buildParts } from "../lib/projekt/parts";
import { describeModule, designToText, hingesFor, makeSpec, plural, specToCsv } from "../lib/projekt/spec";
import { decodeDesign, encodeDesign, parseDesign } from "../lib/projekt/store";
import { DEFAULT_ROOM, heroDesign, template } from "../lib/projekt/templates";

const one = (m: Parameters<typeof makeModule>[0], w = 600): Design =>
  ({ ...template("wlasny"), room: { w, h: 2600, d: 3000 }, modules: [makeModule(m)] });

describe("szablony", () => {
  for (const { id } of ROOM_TYPES)
    for (const w of [1600, DEFAULT_ROOM[id].w, 5200])
      it(`${id} na ścianie ${w} mm nie ma błędów`, () => {
        const d = template(id, { ...DEFAULT_ROOM[id], w });
        expect(check(d).filter((i) => i.level === "error")).toEqual([]);
      });
  it("niski pokój też działa", () => {
    for (const { id } of ROOM_TYPES) expect(check(template(id, { w: 3000, h: 2200, d: 3000 })).filter((i) => i.level === "error"), id).toEqual([]);
  });
  it("domyślny zestaw wypełnia ścianę co do milimetra", () => {
    for (const { id } of ROOM_TYPES.filter((r) => r.id !== "wlasny")) {
      const d = template(id);
      expect(rowWidth(d, "floor"), id).toBe(d.room.w);
    }
  });
  it("mebel z pierwszego ekranu ma zadaną szerokość", () => {
    for (let w = 1200; w <= 4200; w += 37) expect(rowWidth(heroDesign(w, "granat"), "floor")).toBe(w);
  });
});

describe("układ i dopasowanie", () => {
  it("szafki wiszące omijają wysoki słupek", () => {
    const d = template("kuchnia");
    const p = layout(d);
    const tall = p.filter((m) => m.row === "floor" && m.h > d.hangAt);
    expect(tall.length).toBeGreaterThan(0);
    for (const w of p.filter((m) => m.row === "wall")) for (const t of tall) expect(w.x + w.w <= t.x || w.x >= t.x + t.w).toBe(true);
    expect(rowWidth(d, "wall")).toBe(rowSpace(d, "wall"));
  });
  it("dopasowanie nie rusza przerw", () => {
    const d = fitToWall({ ...template("wlasny"), room: { w: 3000, h: 2600, d: 3000 }, modules: [makeModule({ w: 500 }), makeModule({ kind: "gap", w: 600 }), makeModule({ w: 700 }), makeModule({ w: 900 })] });
    expect(d.modules[1].w).toBe(600);
    expect(rowWidth(d, "floor")).toBe(3000);
  });
  it("dopasowanie zachowuje szerokość edytowanej szafki", () => {
    const d = template("szafa");
    const id = d.modules[0].id;
    const e = fitToWall({ ...d, modules: d.modules.map((m) => (m.id === id ? { ...m, w: 500 } : m)) }, id);
    expect(e.modules[0].w).toBe(500);
    expect(rowWidth(e, "floor")).toBe(d.room.w);
  });
  it("zgłasza za szeroki i za wysoki zestaw", () => {
    const issues = check(one({ w: 900, h: 2700 }, 600)).filter((i) => i.level === "error");
    expect(issues.length).toBe(2);
    expect(issues[0].text).toContain("30 cm");
  });
});

describe("elementy i specyfikacja", () => {
  it("żaden element nie ma zerowego ani ujemnego wymiaru", () => {
    for (const { id } of ROOM_TYPES) for (const w of [1200, 3000, 7000])
      for (const p of buildParts(template(id, { ...DEFAULT_ROOM[id], w })).parts) expect(Math.min(p.w, p.h, p.d), `${id} ${p.name}`).toBeGreaterThan(0);
  });
  it("liczy prostą szafkę ręcznie sprawdzonym wynikiem", () => {
    // 600×880×500, cokół 80, jedne drzwi, jedna półka.
    const s = makeSpec(one({ w: 600, h: 880, d: 500, doors: 1, shelves: 1 }));
    const board = 2 * 0.8 * 0.5 + 2 * 0.564 * 0.5 + 0.564 * 0.477 + 0.6 * 0.08;
    expect(s.boardM2).toBeCloseTo(board, 1);
    expect(s.frontM2).toBeCloseTo(0.597 * 0.797, 1);
    // boki 2×0,8 + wieńce 2×0,564 + półka 0,564 + drzwi dookoła
    expect(s.edgeMb).toBeCloseTo(1.6 + 1.128 + 0.564 + 2 * (0.597 + 0.797), 1);
    expect([s.hinges, s.slides, s.handles, s.pieces]).toEqual([2, 0, 1, 8]);
    expect(s.worktopMb).toBe(0.6);
  });
  it("nie opisuje półek, na które nie ma miejsca nad szufladami", () => {
    const m = makeModule({ h: 820, w: 1000, drawers: 3, drawerH: 246, shelves: 1 });
    expect(describeModule(m)).toBe("3 szuflady");
    expect(check(one({ ...m }, 1000))).toEqual([]);
  });
  it("zawiasy i odmiana", () => {
    expect([700, 1500, 1900, 2300].map(hingesFor)).toEqual([2, 3, 4, 5]);
    expect([1, 3, 5, 12, 22].map((n) => plural(n, "szuflada", "szuflady", "szuflad"))).toEqual(["1 szuflada", "3 szuflady", "5 szuflad", "12 szuflad", "22 szuflady"]);
  });
  it("tekst i CSV zawierają projekt", () => {
    const d = template("kuchnia");
    expect(designToText(d)).toContain("3600 × 2600 mm");
    expect(specToCsv(d).split("\r\n").length).toBeGreaterThan(5);
  });
});

describe("zapis i odczyt", () => {
  it("link odtwarza projekt", () => {
    const strip = (d: Design) => ({ ...d, modules: d.modules.map(({ id: _i, ...m }) => m) });
    for (const { id } of ROOM_TYPES) expect(strip(decodeDesign(encodeDesign(template(id)))!)).toEqual(strip(JSON.parse(JSON.stringify(template(id)))));
  });
  it("odrzuca śmieci i przycina skrajne wartości", () => {
    for (const bad of [null, 5, "x", {}, { v: 2, modules: [] }, { v: 1, type: "statek", modules: [] }]) expect(parseDesign(bad)).toBeNull();
    expect(decodeDesign("%%%")).toBeNull();
    const d = parseDesign({ v: 1, type: "szafa", room: { w: 1e9 }, modules: [{ w: -5, drawers: 999, doors: 7, front: "<b>" }] })!;
    expect(d.room.w).toBe(8000);
    expect(d.modules[0]).toMatchObject({ w: 200, drawers: 8, doors: 0 });
    expect(d.modules[0].front).toBeUndefined();
  });
});
