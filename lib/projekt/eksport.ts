import { DECORS, cm, layout, roomName, type Design } from "./model";
import { buildParts, type Part } from "./parts";

/**
 * Eksport do programów CAD, liczony z tego samego modelu co widok 3D.
 * DXF (R12): widok z przodu i z góry w milimetrach.
 * DAE: bryła dla SketchUp i Sweet Home 3D, zapisuje jednostkę w pliku.
 * OBJ: bryła dla PRO100 5.20+, Fusion i Blendera, bez jednostki (milimetry).
 * Czego nie potwierdzono: KD Max, Corpus i import DXF do PRO100. Szczegóły: docs/research/03-referencje-cad-ai.md.
 */

/** DXF R12 nie ma polskich znaków w standardzie, więc zapisujemy tekst bez nich. */
export const ascii = (s: string) =>
  s.replace(/ł/g, "l").replace(/Ł/g, "L").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/×/g, "x").replace(/[–—]/g, "-").replace(/[^\x20-\x7e]/g, "");

const n = (v: number) => (Math.round(v * 1000) / 1000).toString();

const WARSTWY = [
  ["POKOJ", 8], ["KORPUS", 7], ["FRONTY", 5], ["BLAT", 30], ["SPRZET", 1], ["WYMIARY", 3], ["OPISY", 2],
] as const;
type Warstwa = (typeof WARSTWY)[number][0];

const warstwaDla = (p: Part): Warstwa =>
  p.role === "front" ? "FRONTY" : p.role === "worktop" ? "BLAT" : p.role === "sink" || p.role === "oven" ? "SPRZET" : "KORPUS";

export function toDxf(design: Design): string {
  const out: string[] = [];
  const g = (code: number, v: string | number) => out.push(`${code}`, typeof v === "number" ? n(v) : v);
  const line = (l: Warstwa, x1: number, y1: number, x2: number, y2: number) => {
    g(0, "LINE"); g(8, l); g(10, x1); g(20, y1); g(30, 0); g(11, x2); g(21, y2); g(31, 0);
  };
  const rect = (l: Warstwa, x: number, y: number, w: number, h: number) => {
    g(0, "POLYLINE"); g(8, l); g(66, "1"); g(10, 0); g(20, 0); g(30, 0); g(70, "1");
    for (const [a, b] of [[x, y], [x + w, y], [x + w, y + h], [x, y + h]]) { g(0, "VERTEX"); g(8, l); g(10, a); g(20, b); g(30, 0); }
    g(0, "SEQEND"); g(8, l);
  };
  const text = (l: Warstwa, x: number, y: number, h: number, s: string, rot = 0) => {
    // Wyrównanie do środka wymaga drugiego punktu (11/21).
    g(0, "TEXT"); g(8, l); g(10, x); g(20, y); g(30, 0); g(40, h); g(1, ascii(s)); g(50, rot); g(72, "1"); g(11, x); g(21, y); g(31, 0);
  };
  const dimH = (a: number, b: number, y: number, h = 50) => {
    line("WYMIARY", a, y, b, y);
    for (const x of [a, b]) { line("WYMIARY", x, y - 40, x, y + 40); line("WYMIARY", x - 25, y - 25, x + 25, y + 25); }
    text("WYMIARY", (a + b) / 2, y + 18, Math.min(h, (b - a) / 5), `${Math.round(b - a)}`);
  };
  const dimV = (a: number, b: number, x: number) => {
    line("WYMIARY", x, a, x, b);
    for (const y of [a, b]) { line("WYMIARY", x - 40, y, x + 40, y); line("WYMIARY", x - 25, y - 25, x + 25, y + 25); }
    text("WYMIARY", x - 18, (a + b) / 2, 50, `${Math.round(b - a)}`, 90);
  };

  const { w: W, h: H, d: D } = design.room;
  const placed = layout(design), { parts } = buildParts(design);
  const planY = -(D + 1200); // rzut z góry pod widokiem z przodu; ściana u góry rzutu

  g(0, "SECTION"); g(2, "HEADER");
  g(9, "$ACADVER"); g(1, "AC1009");
  g(9, "$INSUNITS"); g(70, "4"); g(9, "$MEASUREMENT"); g(70, "1"); // milimetry
  g(9, "$EXTMIN"); g(10, -500); g(20, planY - 500); g(30, 0);
  g(9, "$EXTMAX"); g(10, Math.max(W, 1) + 500); g(20, H + 600); g(30, 0);
  g(0, "ENDSEC");
  g(0, "SECTION"); g(2, "TABLES");
  g(0, "TABLE"); g(2, "LTYPE"); g(70, "1");
  g(0, "LTYPE"); g(2, "CONTINUOUS"); g(70, "0"); g(3, "Solid line"); g(72, "65"); g(73, "0"); g(40, 0);
  g(0, "ENDTAB");
  g(0, "TABLE"); g(2, "LAYER"); g(70, `${WARSTWY.length}`);
  for (const [name, color] of WARSTWY) { g(0, "LAYER"); g(2, name); g(70, "0"); g(62, `${color}`); g(6, "CONTINUOUS"); }
  g(0, "ENDTAB"); g(0, "ENDSEC");

  g(0, "SECTION"); g(2, "ENTITIES");
  text("OPISY", W / 2, H + 420, 90, `${roomName(design.type)} - widok z przodu, wymiary w mm`);
  rect("POKOJ", 0, 0, W, H);
  for (const p of parts) if (p.role !== "drawerbox" && p.role !== "back") rect(warstwaDla(p), p.x, p.y, p.w, p.h);
  placed.forEach((m, i) => {
    if (m.kind !== "gap") text("OPISY", m.x + m.w / 2, m.y + m.h / 2, 60, `${i + 1}`);
    dimH(m.x, m.x + m.w, m.row === "floor" ? -160 : H + 140);
  });
  dimH(0, W, -340, 60);
  dimV(0, H, -260);

  text("OPISY", W / 2, planY + D + 300, 90, "Widok z gory");
  rect("POKOJ", 0, planY, W, D);
  placed.forEach((m, i) => {
    if (m.kind === "gap") return;
    rect("KORPUS", m.x, planY + D - m.d, m.w, m.d);
    if (m.row === "floor") text("OPISY", m.x + m.w / 2, planY + D - m.d / 2, 60, `${i + 1}`);
  });
  for (const p of parts) if (p.role === "worktop") rect("BLAT", p.x, planY + D - p.d, p.w, p.d);
  dimV(planY, planY + D, -260);
  g(0, "ENDSEC"); g(0, "EOF");
  return out.join("\r\n") + "\r\n";
}

/** Bryła 3D. Oś Y w górę, jednostka: milimetr. Każdy element to osobna grupa z czytelną nazwą. */
export function toObj(design: Design): string {
  const nr = new Map(layout(design).map((m, i) => [m.id, i + 1]));
  const out = [`# ${ascii(roomName(design.type))}, jednostka: mm, os Y w gore`, "# Projekt wstepny, do sprawdzenia po pomiarze"];
  let v = 1;
  buildParts(design).parts.forEach((p, i) => {
    const [x, y, z, X, Y, Z] = [p.x, p.y, p.z, p.x + p.w, p.y + p.h, p.z + p.d].map(n);
    const decor = p.decor ? DECORS[p.decor].name : p.role;
    out.push(`g ${ascii(`szafka${nr.get(p.moduleId)}_${p.name}_${i + 1}`).replace(/\s+/g, "_")}`, `usemtl ${ascii(decor).replace(/\s+/g, "_")}`);
    for (const c of [[x, y, z], [X, y, z], [X, Y, z], [x, Y, z], [x, y, Z], [X, y, Z], [X, Y, Z], [x, Y, Z]]) out.push(`v ${c.join(" ")}`);
    // Ściany zwrócone na zewnątrz.
    for (const f of [[1, 4, 3, 2], [5, 6, 7, 8], [1, 2, 6, 5], [4, 8, 7, 3], [1, 5, 8, 4], [2, 3, 7, 6]]) out.push(`f ${f.map((k) => k + v - 1).join(" ")}`);
    v += 8;
  });
  return out.join("\n") + "\n";
}

const xml = (t: string) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const TROJKATY = "0 3 2 0 2 1 4 5 6 4 6 7 0 1 5 0 5 4 3 7 6 3 6 2 0 4 7 0 7 3 1 2 6 1 6 5";

/** Collada 1.4.1: jedna bryła na element, kolory dekorów, jednostka milimetr. */
export function toDae(design: Design): string {
  const nr = new Map(layout(design).map((m, i) => [m.id, i + 1]));
  const { parts } = buildParts(design);
  const kolor = (p: Part) => (p.decor ? DECORS[p.decor].hex : "#8a8580");
  const kolory = [...new Set(parts.map(kolor))];
  const rgb = (h: string) => [1, 3, 5].map((i) => {
    const v = parseInt(h.slice(i, i + 2), 16) / 255;
    return v.toFixed(4);
  }).join(" ");
  const geo = parts.map((p, i) => {
    const [x, y, z, X, Y, Z] = [p.x, p.y, p.z, p.x + p.w, p.y + p.h, p.z + p.d].map(n);
    const v = [x, y, z, X, y, z, X, Y, z, x, Y, z, x, y, Z, X, y, Z, X, Y, Z, x, Y, Z].join(" ");
    return `<geometry id="g${i}" name="${xml(ascii(p.name))}"><mesh><source id="g${i}p"><float_array id="g${i}a" count="24">${v}</float_array><technique_common><accessor source="#g${i}a" count="8" stride="3"><param name="X" type="float"/><param name="Y" type="float"/><param name="Z" type="float"/></accessor></technique_common></source><vertices id="g${i}v"><input semantic="POSITION" source="#g${i}p"/></vertices><triangles count="12" material="m"><input semantic="VERTEX" source="#g${i}v" offset="0"/><p>${TROJKATY}</p></triangles></mesh></geometry>`;
  });
  const wezly = parts.map((p, i) => `<node id="n${i}" name="${xml(ascii(`Szafka ${nr.get(p.moduleId)} ${p.name}`))}"><instance_geometry url="#g${i}"><bind_material><technique_common><instance_material symbol="m" target="#m${kolory.indexOf(kolor(p))}"/></technique_common></bind_material></instance_geometry></node>`);
  return `<?xml version="1.0" encoding="utf-8"?>
<COLLADA xmlns="http://www.collada.org/2005/11/COLLADASchema" version="1.4.1">
<asset><contributor><authoring_tool>Formatka Meble</authoring_tool></contributor><unit name="millimeter" meter="0.001"/><up_axis>Y_UP</up_axis></asset>
<library_effects>${kolory.map((k, i) => `<effect id="e${i}"><profile_COMMON><technique sid="t"><lambert><diffuse><color>${rgb(k)} 1</color></diffuse></lambert></technique></profile_COMMON></effect>`).join("")}</library_effects>
<library_materials>${kolory.map((k, i) => `<material id="m${i}" name="${Object.values(DECORS).find((d) => d.hex === k) ? xml(ascii(Object.values(DECORS).find((d) => d.hex === k)!.name)) : "metal"}"><instance_effect url="#e${i}"/></material>`).join("")}</library_materials>
<library_geometries>${geo.join("\n")}</library_geometries>
<library_visual_scenes><visual_scene id="s" name="projekt">${wezly.join("\n")}</visual_scene></library_visual_scenes>
<scene><instance_visual_scene url="#s"/></scene>
</COLLADA>
`;
}

/** Krótki podpis pod rysunkiem, np. do nazwy pliku: „kuchnia-360x260”. */
export const nazwaPliku = (d: Design) => `${ascii(d.type)}-${cm(d.room.w)}x${cm(d.room.h)}`.replace(/,/g, "_");
