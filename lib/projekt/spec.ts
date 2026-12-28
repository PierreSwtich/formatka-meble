import { DECORS, HANDLES, hasUpperZone, layout, roomName, type DecorId, type Design, type Module } from "./model";
import { buildParts, type Part } from "./parts";

export interface BoardLine { name: string; a: number; b: number; t: number; qty: number; decor: string; edgeMb: number }
export interface Spec {
  boards: BoardLine[];
  boardM2: number; frontM2: number; backM2: number;
  edgeMb: number; worktopMb: number;
  pieces: number; hinges: number; slides: number; handles: number; rods: number;
}

const round = (n: number, p = 1) => Math.round(n * 10 ** p) / 10 ** p;

/** Liczba zawiasów na drzwi, zależnie od wysokości. */
export const hingesFor = (h: number) => (h <= 900 ? 2 : h <= 1600 ? 3 : h <= 2000 ? 4 : 5);

function flat(p: Part): { a: number; b: number; t: number } {
  const [t, b, a] = [p.w, p.h, p.d].sort((x, y) => x - y);
  return { a: Math.round(a), b: Math.round(b), t: Math.round(t) };
}

/** Długość okleiny w mm: front dookoła, korpus tylko po widocznej przedniej krawędzi. */
function edgeLength(p: Part): number {
  if (p.edge === "all") return 2 * (p.w + p.h);
  if (p.edge !== "front") return 0;
  return p.d > Math.min(p.w, p.h) && p.w > p.h ? p.w : p.role === "body" && p.w <= p.h ? p.h : Math.max(p.w, p.role === "drawerbox" ? p.d : 0);
}

export function makeSpec(design: Design): Spec {
  const { parts } = buildParts(design);
  const s: Spec = { boards: [], boardM2: 0, frontM2: 0, backM2: 0, edgeMb: 0, worktopMb: 0, pieces: 0, hinges: 0, slides: 0, handles: 0, rods: 0 };
  const lines = new Map<string, BoardLine>();
  for (const p of parts) {
    if (p.role === "rod") { s.rods++; continue; }
    if (p.role === "sink" || p.role === "oven" || p.role === "handle") continue;
    if (p.role === "worktop") { s.worktopMb += p.w / 1000; continue; }
    const { a, b, t } = flat(p);
    const m2 = (a * b) / 1e6;
    if (p.role === "front") s.frontM2 += m2;
    else if (t <= 3) s.backM2 += m2;
    else s.boardM2 += m2;
    const mb = edgeLength(p) / 1000;
    s.edgeMb += mb;
    s.pieces++;
    if (p.name === "Drzwi") s.hinges += hingesFor(p.h);
    if (p.name === "Front szuflady") s.slides++;
    if (p.role === "front" && design.finish.handle !== "brak") s.handles++;
    const decor = t <= 3 ? "HDF" : DECORS[p.decor as DecorId].name;
    const key = [p.name, a, b, t, decor].join("|");
    const line = lines.get(key);
    if (line) { line.qty++; line.edgeMb += mb; } else lines.set(key, { name: p.name, a, b, t, qty: 1, decor, edgeMb: mb });
  }
  s.boards = [...lines.values()].map((l) => ({ ...l, edgeMb: round(l.edgeMb, 2) }));
  s.boardM2 = round(s.boardM2); s.frontM2 = round(s.frontM2); s.backM2 = round(s.backM2);
  s.edgeMb = round(s.edgeMb); s.worktopMb = round(s.worktopMb);
  return s;
}

export function describeModule(m: Module): string {
  if (m.kind === "gap") return "Wolne miejsce";
  if (m.kind === "desk") return "Biurko";
  const bits: string[] = [];
  if (m.equipment === "sink") bits.push("zlew");
  if (m.equipment === "oven") bits.push("piekarnik");
  if (m.drawers) bits.push(plural(m.drawers, "szuflada", "szuflady", "szuflad"));
  const upper = hasUpperZone(m) && m.equipment !== "oven";
  if (m.doors && upper) bits.push(plural(m.doors, "drzwi", "drzwi", "drzwi"));
  if (m.rod && upper) bits.push("drążek");
  if (m.shelves && upper) bits.push(plural(m.shelves, "półka", "półki", "półek"));
  const s = bits.join(", ") || "pusta";
  return s[0].toUpperCase() + s.slice(1);
}

export function plural(n: number, one: string, few: string, many: string): string {
  const d = n % 10, h = n % 100;
  return `${n} ${n === 1 ? one : d >= 2 && d <= 4 && (h < 12 || h > 14) ? few : many}`;
}

/** Czytelny opis projektu do wiadomości e-mail. */
export function designToText(design: Design): string {
  const s = makeSpec(design);
  const pl = (n: number) => `${n}`.replace(".", ",");
  const f = design.finish;
  const out = [
    `Projekt: ${roomName(design.type)}`,
    `Ściana: ${design.room.w} × ${design.room.h} mm, głębokość pokoju ${design.room.d} mm`,
    `Fronty: ${DECORS[f.front].name} | Korpus: ${DECORS[f.body].name} | Blat: ${DECORS[f.worktop].name} | Uchwyty: ${HANDLES.find((h) => h.id === f.handle)!.name}`,
    "",
    "Szafki od lewej (szer. × wys. × gł. w mm):",
  ];
  layout(design).forEach((m, i) =>
    out.push(`${i + 1}. ${m.row === "wall" ? "[wisząca] " : ""}${m.w} × ${m.h} × ${m.d} – ${describeModule(m)}${m.front ? `, front: ${DECORS[m.front].name}` : ""}`));
  out.push(
    "",
    "Wstępne zestawienie (bez luzów montażowych, do sprawdzenia po pomiarze):",
    `Płyta 18 mm: ${pl(s.boardM2)} m² | Fronty: ${pl(s.frontM2)} m² | HDF: ${pl(s.backM2)} m² | Okleina: ${pl(s.edgeMb)} mb | Blat: ${pl(s.worktopMb)} mb`,
    `Elementy: ${s.pieces} | Zawiasy: ${s.hinges} | Prowadnice: ${s.slides} kpl. | Uchwyty: ${s.handles} | Drążki: ${s.rods}`,
  );
  return out.join("\n");
}

/** Lista formatek do arkusza (średnik i przecinek dziesiętny, jak w polskim Excelu). */
export function specToCsv(design: Design): string {
  const rows = [["Element", "Długość [mm]", "Szerokość [mm]", "Grubość [mm]", "Sztuk", "Dekor", "Okleina [mb]"]];
  for (const b of makeSpec(design).boards) rows.push([b.name, `${b.a}`, `${b.b}`, `${b.t}`, `${b.qty}`, b.decor, `${b.edgeMb}`.replace(".", ",")]);
  return "\uFEFF" + rows.map((r) => r.join(";")).join("\r\n");
}
