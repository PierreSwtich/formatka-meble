import { DECORS, LIMITS, fitToWall, clamp, makeModule, newId, type DecorId, type Design, type Module, type RoomType, ROOM_TYPES, HANDLES } from "./model";

const obj = (v: unknown): Record<string, unknown> => (v && typeof v === "object" ? (v as Record<string, unknown>) : {});
const num = (v: unknown, fallback: number, lim: readonly [number, number]) => clamp(typeof v === "number" && Number.isFinite(v) ? v : fallback, lim);
const oneOf = <T,>(v: unknown, list: readonly T[], fallback: T): T => (list.includes(v as T) ? (v as T) : fallback);
const DECOR_IDS = Object.keys(DECORS) as DecorId[];

/** Czyta projekt z pliku, linku albo pamięci przeglądarki. Nieznane wartości zastępuje domyślnymi; zły format zwraca null. */
export function parseDesign(input: unknown): Design | null {
  const o = obj(input);
  if (o.v !== 1 || !Array.isArray(o.modules)) return null;
  const type = ROOM_TYPES.find((r) => r.id === o.type)?.id as RoomType | undefined;
  if (!type) return null;
  const room = obj(o.room), fin = obj(o.finish);
  const modules = o.modules.slice(0, LIMITS.modules).map((raw): Module => {
    const m = obj(raw);
    return makeModule({
      id: newId(),
      kind: oneOf(m.kind, ["cabinet", "desk", "gap"] as const, "cabinet"),
      row: oneOf(m.row, ["floor", "wall"] as const, "floor"),
      w: num(m.w, 600, LIMITS.w), h: num(m.h, 820, LIMITS.h), d: num(m.d, 560, LIMITS.d),
      drawers: num(m.drawers, 0, LIMITS.drawers), drawerH: num(m.drawerH, 200, LIMITS.drawerH),
      doors: oneOf(m.doors, [0, 1, 2] as const, 0), shelves: num(m.shelves, 0, LIMITS.shelves),
      rod: m.rod === true, equipment: oneOf(m.equipment, ["none", "sink", "oven"] as const, "none"),
      ...(DECOR_IDS.includes(m.front as DecorId) ? { front: m.front as DecorId } : {}),
    });
  });
  return {
    v: 1, type,
    room: { w: num(room.w, 3000, LIMITS.roomW), h: num(room.h, 2600, LIMITS.roomH), d: num(room.d, 3000, LIMITS.roomD) },
    hangAt: num(o.hangAt, 1450, LIMITS.hangAt),
    modules,
    finish: {
      front: oneOf(fin.front, DECOR_IDS, "bialy"), body: oneOf(fin.body, DECOR_IDS, "dab"),
      worktop: oneOf(fin.worktop, DECOR_IDS, "dab"), handle: oneOf(fin.handle, HANDLES.map((h) => h.id), "listwa"),
    },
  };
}

export function parseDesignText(text: string): Design | null {
  try { return parseDesign(JSON.parse(text)); } catch { return null; }
}

/** Odpowiedź api/szkic-ai.php jako projekt. Przechodzi przez te same limity co plik z zewnątrz. */
export function zeSzkicu(odp: unknown, type: RoomType, room: Design["room"]): Design | null {
  const o = obj(odp);
  if (!Array.isArray(o.szafki) || !o.szafki.length) return null;
  // Szeroki otwór (drzwi, okno) dzielimy na części, bo pojedyncza przerwa ma limit szerokości. Piekarnik ma zawsze 60 cm.
  const szafki = o.szafki.slice(0, LIMITS.modules).flatMap((x) => {
    const m = obj(x), w = typeof m.w === "number" && Number.isFinite(m.w) ? Math.min(m.w, room.w) : 600;
    if (m.kind === "gap" && w > LIMITS.w[1]) { const n = Math.ceil(w / LIMITS.w[1]); return Array.from({ length: n }, () => ({ ...m, w: w / n })); }
    return [m.equipment === "oven" ? { ...m, w: 600 } : m];
  });
  const d = parseDesign({ v: 1, type, room, hangAt: Math.min(1450, room.h - 780), modules: szafki, finish: { front: o.front, body: "orzech", worktop: "kamien", handle: "brak" } });
  if (!d) return null;
  const max = room.h - 20;
  return fitToWall({ ...d, modules: d.modules.map((m) => {
    const h = Math.min(m.h, m.row === "wall" ? max - d.hangAt : max), miejsce = h - (m.row === "floor" ? 80 : 0);
    const drawers = Math.min(m.drawers, Math.floor(miejsce / LIMITS.drawerH[0]));
    return { ...m, h, drawers, drawerH: drawers ? Math.max(LIMITS.drawerH[0], Math.min(m.drawerH, Math.floor(miejsce / drawers))) : m.drawerH };
  }) });
}

/** Projekt w adresie strony (po #), więc nie trafia na serwer. */
export function encodeDesign(design: Design): string {
  const slim = { ...design, modules: design.modules.map(({ id: _id, ...m }) => m) };
  const bytes = new TextEncoder().encode(JSON.stringify(slim));
  let s = "";
  bytes.forEach((b) => (s += String.fromCharCode(b)));
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export function decodeDesign(code: string): Design | null {
  try {
    const s = atob(code.replace(/-/g, "+").replace(/_/g, "/"));
    return parseDesignText(new TextDecoder().decode(Uint8Array.from(s, (c) => c.charCodeAt(0))));
  } catch { return null; }
}

const KEY = "formatka-meble:projekt";
export const saveLocal = (d: Design) => { try { localStorage.setItem(KEY, JSON.stringify(d)); return true; } catch { return false; } };
export const loadLocal = (): Design | null => { try { const t = localStorage.getItem(KEY); return t ? parseDesignText(t) : null; } catch { return null; } };
