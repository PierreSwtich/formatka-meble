import { BACK, BOARD, FRONT_GAP, PLINTH, WORKTOP, WORKTOP_MAX_H, layout, type DecorId, type Design, type Placed } from "./model";

export type PartRole = "body" | "back" | "front" | "worktop" | "plinth" | "drawerbox" | "rod" | "sink" | "oven" | "handle";

/** Prostopadłościan. x, y, z to lewy dolny tylny narożnik. */
export interface Part {
  moduleId: string;
  role: PartRole;
  name: string;
  x: number; y: number; z: number;
  w: number; h: number; d: number;
  decor?: DecorId;
  /** Jak element się otwiera: drzwi na zawiasie albo szuflada o danym numerze. */
  opens?: "left" | "right" | "drawer";
  group?: string;
  /** Krawędzie do oklejenia: przednia albo wszystkie cztery. */
  edge?: "front" | "all";
}

export interface Compartment { moduleId: string; x: number; y: number; w: number; h: number; d: number; closed: boolean }

/** Rozbija projekt na elementy. Z tej listy korzysta widok 3D, rysunek i specyfikacja. */
export function buildParts(design: Design): { parts: Part[]; open: Compartment[] } {
  const placed = layout(design);
  const parts: Part[] = [];
  const open: Compartment[] = [];
  for (const m of placed) {
    if (m.kind === "gap") continue;
    if (m.kind === "desk") desk(m, design, parts);
    else cabinet(m, design, parts, open);
  }
  worktops(placed, design, parts);
  return { parts, open };
}

function desk(m: Placed, design: Design, parts: Part[]) {
  const c = { moduleId: m.id, decor: design.finish.body };
  const h = m.h;
  parts.push(
    { ...c, role: "body", name: "Bok", x: m.x, y: 0, z: 0, w: BOARD, h, d: m.d, edge: "front" },
    { ...c, role: "body", name: "Bok", x: m.x + m.w - BOARD, y: 0, z: 0, w: BOARD, h, d: m.d, edge: "front" },
    { ...c, role: "body", name: "Łącznik biurka", x: m.x + BOARD, y: h - 300, z: 40, w: m.w - 2 * BOARD, h: 300, d: BOARD, edge: "front" },
  );
}

function cabinet(m: Placed, design: Design, parts: Part[], open: Compartment[]) {
  const T = BOARD;
  const base = m.row === "floor" ? PLINTH : 0;
  const y0 = m.y + base;
  const H = m.h - base;
  const inner = m.w - 2 * T;
  const c = { moduleId: m.id, decor: design.finish.body };
  const f = { moduleId: m.id, decor: m.front ?? design.finish.front };
  const G = FRONT_GAP;

  parts.push(
    { ...c, role: "body", name: "Bok", x: m.x, y: y0, z: 0, w: T, h: H, d: m.d, edge: "front" },
    { ...c, role: "body", name: "Bok", x: m.x + m.w - T, y: y0, z: 0, w: T, h: H, d: m.d, edge: "front" },
    { ...c, role: "body", name: "Wieniec", x: m.x + T, y: y0, z: 0, w: inner, h: T, d: m.d, edge: "front" },
    { ...c, role: "body", name: "Wieniec", x: m.x + T, y: y0 + H - T, z: 0, w: inner, h: T, d: m.d, edge: "front" },
    { ...c, role: "back", name: "Plecy", x: m.x + T, y: y0 + T, z: 0, w: inner, h: H - 2 * T, d: BACK },
  );
  if (base) parts.push({ ...c, role: "plinth", name: "Cokół", x: m.x, y: 0, z: m.d - 50, w: m.w, h: base, d: T });

  // Szuflady od dołu.
  let zone = y0;
  const drawersH = Math.min(m.drawers * m.drawerH, H);
  if (m.drawers) {
    const each = drawersH / m.drawers;
    for (let i = 0; i < m.drawers; i++) {
      const group = `${m.id}:s${i}`;
      const fy = y0 + i * each + G / 2;
      const fh = each - G;
      parts.push({ ...f, role: "front", name: "Front szuflady", x: m.x + G / 2, y: fy, z: m.d, w: m.w - G, h: fh, d: T, opens: "drawer", group, edge: "all" });
      const bw = inner - 26, bh = Math.max(60, fh - 60), bd = m.d - 60, bx = m.x + T + 13, by = fy + 25, bz = m.d - bd;
      const b = { ...c, role: "drawerbox" as const, opens: "drawer" as const, group };
      parts.push(
        { ...b, name: "Bok szuflady", x: bx, y: by, z: bz, w: T, h: bh, d: bd, edge: "front" },
        { ...b, name: "Bok szuflady", x: bx + bw - T, y: by, z: bz, w: T, h: bh, d: bd, edge: "front" },
        { ...b, name: "Tył szuflady", x: bx + T, y: by, z: bz, w: bw - 2 * T, h: bh, d: T, edge: "front" },
        { ...b, name: "Dno szuflady", x: bx + T, y: by, z: bz + T, w: bw - 2 * T, h: BACK, d: bd - T },
      );
    }
    zone = y0 + drawersH;
    if (H - drawersH > 60) parts.push({ ...c, role: "body", name: "Przegroda pozioma", x: m.x + T, y: zone - T / 2, z: 0, w: inner, h: T, d: m.d - 2, edge: "front" });
  }

  const zoneH = y0 + H - zone;
  if (zoneH <= 60) return;
  const lo = zone + (m.drawers ? T / 2 : T);
  const hi = y0 + H - T;

  if (m.equipment === "oven") {
    parts.push({ moduleId: m.id, role: "oven", name: "Miejsce na piekarnik", x: m.x + G, y: zone + G, z: m.d - 40, w: m.w - 2 * G, h: zoneH - 2 * G, d: 58 });
    return;
  }
  if (m.equipment === "sink") parts.push({ moduleId: m.id, role: "sink", name: "Zlew", x: m.x + 60, y: y0 + H, z: 90, w: m.w - 120, h: WORKTOP + 1, d: m.d - 170 });

  // Półki: przy drążku pierwsza idzie pod sam wierzch, reszta na dół.
  const levels: number[] = [];
  if (m.rod) {
    if (m.shelves > 0) levels.push(hi - 320);
    for (let i = 1; i < m.shelves; i++) levels.push(lo + i * 300);
  } else {
    for (let i = 1; i <= m.shelves; i++) levels.push(lo + ((hi - lo) * i) / (m.shelves + 1));
  }
  const ok = levels.filter((y) => y > lo + 80 && y < hi - 80).sort((a, b) => a - b);
  for (const y of ok) parts.push({ ...c, role: "body", name: "Półka", x: m.x + T, y: y - T / 2, z: BACK, w: inner, h: T, d: m.d - 20 - BACK, edge: "front" });
  if (m.rod) {
    const under = m.shelves > 0 ? hi - 320 : hi;
    parts.push({ moduleId: m.id, role: "rod", name: "Drążek", x: m.x + T, y: under - 75, z: m.d / 2 - 14, w: inner, h: 28, d: 28 });
  } else {
    const stops = [lo, ...ok.map((y) => y + T / 2)];
    stops.forEach((y, i) => open.push({ moduleId: m.id, x: m.x + T, y, w: inner, h: (ok[i] !== undefined ? ok[i] - T / 2 : hi) - y, d: m.d - 20, closed: m.doors > 0 }));
  }

  if (m.doors) {
    const w = m.w / m.doors;
    for (let i = 0; i < m.doors; i++)
      parts.push({ ...f, role: "front", name: "Drzwi", x: m.x + i * w + G / 2, y: zone + G / 2, z: m.d, w: w - G, h: zoneH - G, d: T, opens: m.doors === 2 && i === 1 ? "right" : "left", group: `${m.id}:d${i}`, edge: "all" });
  }
}

/** Blat biegnie nad sąsiadującymi niskimi szafkami, także nad miejscem na zmywarkę. */
function worktops(placed: Placed[], design: Design, parts: Part[]) {
  const low = (m: Placed) => m.row === "floor" && m.h <= WORKTOP_MAX_H;
  let run: Placed[] = [];
  const flush = () => {
    if (run.some((m) => m.kind !== "gap")) {
      const solid = run.filter((m) => m.kind !== "gap");
      const top = Math.max(...solid.map((m) => m.h));
      const d = Math.max(...solid.map((m) => m.d)) + 38;
      parts.push({ moduleId: solid[0].id, role: "worktop", name: "Blat", decor: design.finish.worktop, x: run[0].x, y: top, z: 0, w: run.reduce((s, m) => s + m.w, 0), h: WORKTOP, d, edge: "front" });
    }
    run = [];
  };
  for (const m of placed.filter((p) => p.row === "floor")) {
    const prev = run.find((r) => r.kind !== "gap");
    if (low(m) && !(prev && m.kind !== "gap" && prev.h !== m.h)) run.push(m);
    else { flush(); if (low(m)) run.push(m); }
  }
  flush();
}
