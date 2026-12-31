/**
 * Model projektu. Wszystkie wymiary w milimetrach.
 * Układ: x w prawo wzdłuż ściany, y w górę, z od ściany w głąb pokoju.
 */
export type RoomType = "kuchnia" | "szafa" | "garderoba" | "lazienka" | "salon" | "dziecko" | "biuro" | "wlasny";
export type Row = "floor" | "wall";
export type Equipment = "none" | "sink" | "oven";
export type HandleType = "brak" | "listwa" | "galka";
export type DecorId = "bialy" | "kaszmir" | "szalwia" | "morski" | "granat" | "terakota" | "burgund" | "grafit" | "dab" | "orzech" | "kamien";

export interface Module {
  id: string;
  kind: "cabinet" | "desk" | "gap";
  row: Row;
  w: number;
  h: number;
  d: number;
  drawers: number;
  drawerH: number;
  doors: 0 | 1 | 2;
  shelves: number;
  rod: boolean;
  equipment: Equipment;
  /** Kolor frontu tylko tej szafki; brak = kolor całego projektu. */
  front?: DecorId;
}

export interface Design {
  v: 1;
  type: RoomType;
  room: { w: number; h: number; d: number };
  /** Wysokość dolnej krawędzi szafek wiszących nad podłogą. */
  hangAt: number;
  modules: Module[];
  finish: { front: DecorId; body: DecorId; worktop: DecorId; handle: HandleType };
}

export const ROOM_TYPES: { id: RoomType; name: string }[] = [
  { id: "kuchnia", name: "Kuchnia" },
  { id: "szafa", name: "Szafa" },
  { id: "garderoba", name: "Garderoba" },
  { id: "lazienka", name: "Łazienka" },
  { id: "salon", name: "Salon i RTV" },
  { id: "dziecko", name: "Pokój dziecka" },
  { id: "biuro", name: "Biuro" },
  { id: "wlasny", name: "Własny mebel" },
];

export const roomName = (t: RoomType) => ROOM_TYPES.find((r) => r.id === t)!.name;

export const DECORS: Record<DecorId, { name: string; hex: string; wood?: boolean }> = {
  bialy: { name: "Biały", hex: "#f1f0ec" },
  kaszmir: { name: "Kaszmir", hex: "#cfc4b6" },
  szalwia: { name: "Szałwia", hex: "#a3b09b" },
  morski: { name: "Morski", hex: "#5d8d8a" },
  granat: { name: "Granat", hex: "#22418c" },
  terakota: { name: "Terakota", hex: "#b8644a" },
  burgund: { name: "Burgund", hex: "#6b2029" },
  grafit: { name: "Grafit", hex: "#3b3e42" },
  dab: { name: "Dąb", hex: "#c4a27c", wood: true },
  orzech: { name: "Orzech", hex: "#7a5238", wood: true },
  kamien: { name: "Jasny kamień", hex: "#d9d7d1" },
};

export const FRONT_DECORS: DecorId[] = ["bialy", "kaszmir", "szalwia", "morski", "granat", "terakota", "burgund", "grafit", "dab", "orzech"];
export const BODY_DECORS: DecorId[] = ["dab", "orzech", "bialy", "kaszmir", "grafit"];
export const TOP_DECORS: DecorId[] = ["dab", "orzech", "kamien", "bialy", "grafit"];

export const HANDLES: { id: HandleType; name: string }[] = [
  { id: "listwa", name: "Listwa" },
  { id: "galka", name: "Gałka" },
  { id: "brak", name: "Bez uchwytów" },
];

export const BOARD = 18;
export const BACK = 3;
export const PLINTH = 80;
export const WORKTOP = 38;
export const FRONT_GAP = 3;
/** Do tej wysokości szafka stojąca dostaje blat. */
export const WORKTOP_MAX_H = 950;

export const LIMITS = {
  roomW: [600, 8000], roomH: [1500, 4000], roomD: [1000, 8000],
  w: [200, 1500], h: [200, 3000], d: [150, 900], drawerH: [100, 450],
  drawers: [0, 8], shelves: [0, 10], hangAt: [900, 2400], modules: 40,
} as const;

/** Zakres, w jakim „Dopasuj do ściany” zmienia szerokość szafek. */
const FIT_MIN = 250;
const FIT_MAX = 1200;

export const clamp = (n: number, [lo, hi]: readonly [number, number]) => Math.min(hi, Math.max(lo, Math.round(n)));

/** Milimetry jako centymetry z polskim przecinkiem: 2865 → „286,5”. */
export const cm = (mm: number) => `${Math.round(mm) / 10}`.replace(".", ",");

let counter = 0;
export const newId = () => `m${Date.now().toString(36)}${(counter++).toString(36)}`;

export function makeModule(p: Partial<Module>): Module {
  return {
    id: newId(), kind: "cabinet", row: "floor", w: 600, h: 820, d: 560,
    drawers: 0, drawerH: 200, doors: 0, shelves: 1, rod: false, equipment: "none", ...p,
  };
}

/** Czy nad szufladami zostaje miejsce na półki lub drzwi. */
export const hasUpperZone = (m: Module) => m.h - (m.row === "floor" ? PLINTH : 0) - m.drawers * m.drawerH > 60;

export interface Placed extends Module { x: number; y: number }

/** Najdłuższy odcinek ściany, nad którym nie stoi nic sięgającego szafek wiszących. */
function wallSpan(design: Design, floor: Placed[]): [number, number] {
  const blocks = floor.filter((m) => m.kind !== "gap" && m.h > design.hangAt).map((m) => [m.x, m.x + m.w] as const);
  let best: [number, number] = [0, 0];
  let at = 0;
  for (const [a, b] of [...blocks, [design.room.w, design.room.w] as const]) {
    if (a - at > best[1] - best[0]) best = [at, a];
    at = Math.max(at, b);
  }
  return best;
}

/** Układa szafki od lewej, każdy rząd osobno. */
export function layout(design: Design): Placed[] {
  let x = 0;
  const floor = design.modules.filter((m) => m.row === "floor").map((m) => {
    const p = { ...m, x, y: 0 };
    x += m.w;
    return p;
  });
  let wx = wallSpan(design, floor)[0];
  const wall = design.modules.filter((m) => m.row === "wall").map((m) => {
    const p = { ...m, x: wx, y: design.hangAt };
    wx += m.w;
    return p;
  });
  return [...floor, ...wall];
}

export function rowSpace(design: Design, row: Row): number {
  if (row === "floor") return design.room.w;
  const [a, b] = wallSpan(design, layout(design).filter((m) => m.row === "floor"));
  return b - a;
}

export const rowWidth = (design: Design, row: Row) =>
  design.modules.filter((m) => m.row === row).reduce((s, m) => s + m.w, 0);

function fitWidths(widths: number[], target: number): number[] {
  const out = [...widths];
  let free = out.map((_, i) => i);
  let rest = target;
  while (free.length) {
    const sum = free.reduce((s, i) => s + widths[i], 0);
    const k = rest / sum;
    const stuck = free.filter((i) => widths[i] * k < FIT_MIN || widths[i] * k > FIT_MAX);
    if (!stuck.length) {
      free.forEach((i) => (out[i] = Math.floor(widths[i] * k)));
      out[free[free.length - 1]] += Math.round(rest - free.reduce((s, i) => s + out[i], 0));
      return out;
    }
    // Skrajne szafki zatrzymują się na granicy; resztę dzielą pozostałe.
    const over = k > 1;
    const now = stuck.filter((i) => (over ? widths[i] * k > FIT_MAX : widths[i] * k < FIT_MIN));
    for (const i of now.length ? now : stuck) {
      out[i] = widths[i] * k > FIT_MAX ? FIT_MAX : FIT_MIN;
      rest -= out[i];
    }
    const done = new Set(now.length ? now : stuck);
    free = free.filter((i) => !done.has(i));
    if (rest <= 0) { free.forEach((i) => (out[i] = FIT_MIN)); break; }
  }
  return out;
}

/** Rozciąga lub zwęża szafki tak, by rząd wypełnił ścianę. Przerwy (np. na lodówkę) i szafka `keep` zostają bez zmian. */
export function fitToWall(design: Design, keep?: string): Design {
  let next = design;
  for (const row of ["floor", "wall"] as const) {
    const target = rowSpace(next, row);
    const all = next.modules.filter((m) => m.row === row);
    const fixed = (m: Module) => m.kind === "gap" || m.equipment === "oven" || m.id === keep; // piekarnik ma stałe 60 cm
    const flex = all.filter((m) => !fixed(m));
    if (!flex.length) continue;
    const gaps = all.filter(fixed).reduce((s, m) => s + m.w, 0);
    const widths = fitWidths(flex.map((m) => m.w), target - gaps);
    const map = new Map(flex.map((m, i) => [m.id, widths[i]]));
    next = { ...next, modules: next.modules.map((m) => (map.has(m.id) ? { ...m, w: map.get(m.id)! } : m)) };
  }
  return next;
}

export interface Issue { level: "error" | "hint"; text: string; moduleId?: string }

export function check(design: Design): Issue[] {
  const out: Issue[] = [];
  for (const row of ["floor", "wall"] as const) {
    const over = rowWidth(design, row) - rowSpace(design, row);
    if (over > 0) out.push({ level: "error", text: `${row === "floor" ? "Szafki stojące" : "Szafki wiszące"} nie mieszczą się na ścianie: o ${cm(over)} cm za szeroko.` });
  }
  layout(design).forEach((m, i) => {
    const nr = `Szafka ${i + 1}`;
    if (m.kind === "gap") return;
    const top = (m.row === "wall" ? design.hangAt : 0) + m.h;
    if (top > design.room.h) out.push({ level: "error", moduleId: m.id, text: `${nr} jest o ${cm(top - design.room.h)} cm za wysoka do tego pokoju.` });
    if (m.d > design.room.d) out.push({ level: "error", moduleId: m.id, text: `${nr} jest głębsza niż pokój.` });
    if (m.kind === "cabinet" && m.shelves > 0 && m.equipment !== "oven" && hasUpperZone(m) && m.w > 900) out.push({ level: "hint", moduleId: m.id, text: `${nr}: półka szersza niż 90 cm może się uginać. Podziel szafkę na dwie albo zostaw to do sprawdzenia nam.` });
    if (m.doors && hasUpperZone(m) && m.w / m.doors > 650) out.push({ level: "hint", moduleId: m.id, text: `${nr}: drzwi szersze niż 65 cm są ciężkie. Rozważ dwoje drzwi.` });
    if (m.kind === "cabinet" && m.drawers * m.drawerH > m.h - (m.row === "floor" ? PLINTH : 0) && m.drawers > 0)
      out.push({ level: "error", moduleId: m.id, text: `${nr}: szuflady są wyższe niż szafka. Zmniejsz ich liczbę lub wysokość.` });
  });
  return out;
}
