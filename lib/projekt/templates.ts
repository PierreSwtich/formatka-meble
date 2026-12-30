import { fitToWall, makeModule as M, type Design, type RoomType } from "./model";

const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const base = (type: RoomType, w: number, h: number, d: number, modules: Design["modules"], finish: Partial<Design["finish"]> = {}, hangAt = 1450): Design =>
  ({ v: 1, type, room: { w, h, d }, hangAt, modules, finish: { front: "bialy", body: "dab", worktop: "dab", handle: "listwa", ...finish } });

export const DEFAULT_ROOM: Record<RoomType, { w: number; h: number; d: number }> = {
  kuchnia: { w: 3600, h: 2600, d: 3000 },
  szafa: { w: 2700, h: 2600, d: 3000 },
  garderoba: { w: 3000, h: 2600, d: 2200 },
  lazienka: { w: 2000, h: 2500, d: 2200 },
  salon: { w: 3400, h: 2600, d: 4000 },
  dziecko: { w: 3000, h: 2600, d: 3200 },
  biuro: { w: 3200, h: 2700, d: 3500 },
  wlasny: { w: 2400, h: 2600, d: 3000 },
};

/** Gotowy zestaw na start, dopasowany do podanej ściany. */
export function template(type: RoomType, room = DEFAULT_ROOM[type]): Design {
  const { w, h, d } = room;
  const tall = Math.min(h - 100, 2400);
  const regal = (i: number) => M({ h: Math.min(tall, 2100), d: 400, w: 800, doors: i % 2 ? 0 : 2, shelves: 5 });
  const make = (): Design => {
    switch (type) {
      case "kuchnia": {
        const hang = Math.min(1420, h - 720 - 60), slupek = w >= 2300; // na krótszej ścianie słupek zabrałby cały blat
        const n = Math.max(1, Math.round((w - 1200) / 700));
        const mid = range(Math.max(0, n - 2)).map((i) => M(i % 2 ? { doors: 2, w: 800 } : { drawers: 3, drawerH: 246, w: 800 }));
        const floor = [
          ...(w < 1700 ? [] : [M({ drawers: 3, drawerH: 246, w: 700 })]),
          M({ doors: 2, equipment: "sink", shelves: 0, w: 700 }),
          ...mid,
          M({ equipment: "oven", drawers: 1, drawerH: 145, shelves: 0, w: 600 }),
          ...(slupek ? [M({ h: tall, doors: 2, drawers: 0, shelves: 5, w: 600 })] : []),
        ];
        const wallN = Math.max(1, Math.round((w - (slupek ? 600 : 0)) / 750));
        return base(type, w, h, d, [...floor, ...range(wallN).map((i) => M({ row: "wall", h: 720, d: 330, doors: i === 1 && wallN > 2 ? 0 : 2, shelves: 1, w: 750 }))], { front: "burgund", body: "orzech", worktop: "kamien", handle: "brak" }, hang);
      }
      case "szafa":
        return base(type, w, h, d, range(Math.max(1, Math.round(w / 850))).map((i) => M({ h: tall, d: 600, w: 850, doors: 2, ...(i % 2 ? { drawers: 3, drawerH: 200, shelves: 4 } : { rod: true, shelves: 1 }) })), { front: "kaszmir", body: "orzech", worktop: "orzech", handle: "brak" });
      case "garderoba":
        return base(type, w, h, d, range(Math.max(1, Math.round(w / 800))).map((i) => M({ h: tall, d: 500, w: 800, ...(i % 3 === 0 ? { rod: true, shelves: 2 } : i % 3 === 1 ? { drawers: 3, drawerH: 200, shelves: 4 } : { shelves: 6 }) })), { front: "kaszmir", body: "orzech", worktop: "orzech", handle: "galka" });
      case "lazienka":
        return base(type, w, h, d, [
          ...range(Math.max(1, Math.round((w - 400) / 800))).map((i) => M({ h: 780, d: 460, w: 800, drawers: 2, drawerH: 350, shelves: 0, equipment: i === 0 ? "sink" : "none" })),
          M({ h: Math.min(tall, 2000), d: 350, w: 400, doors: 1, shelves: 4 }),
          M({ row: "wall", h: 700, d: 160, w: 800, doors: 2, shelves: 2 }),
        ], { front: "orzech", body: "orzech", worktop: "kamien", handle: "brak" }, Math.min(1250, h - 760));
      case "salon": {
        const slupki = w < 1800 ? 1 : 2 + Math.max(0, Math.floor((w - 3400) / 1200));
        const n = Math.max(1, Math.round((w - 500 * slupki) / 900));
        return base(type, w, h, d, [
          ...range(slupki - 1).map((i) => M({ h: 2000, d: 380, w: 500, ...(i % 2 ? { doors: 1 as const } : { drawers: 2, drawerH: 230 }), shelves: 4 })),
          ...range(n).map((i) => M({ h: 480, d: 420, w: 900, ...(i % 2 ? { doors: 0, shelves: 0 } : { drawers: 1, drawerH: 400, shelves: 0 }) })),
          M({ h: 2000, d: 380, w: 500, doors: 1, shelves: 4 }),
        ], { front: "burgund", body: "orzech", worktop: "orzech", handle: "brak" });
      }
      case "dziecko":
        return base(type, w, h, d, [
          M({ kind: "desk", h: 720, d: 600, w: 1200, shelves: 0 }),
          M({ h: 720, d: 560, w: 450, drawers: 3, drawerH: 213, shelves: 0 }),
          M({ h: Math.min(tall, 2000), d: 380, w: 700, drawers: 2, drawerH: 220, shelves: 4 }),
          M({ row: "wall", h: 360, d: 260, w: 800, shelves: 0 }),
          M({ row: "wall", h: 360, d: 260, w: 800, shelves: 0 }),
        ], { front: "terakota", handle: "galka" }, Math.min(1500, h - 420));
      case "biuro":
        return base(type, w, h, d, [
          ...(w < 2600 ? [] : [regal(0)]),
          ...(w < 1600 ? [] : [M({ kind: "desk", h: 720, d: 700, w: 1200, shelves: 0 }), M({ h: 720, d: 600, w: 450, drawers: 3, drawerH: 213, shelves: 0 })]),
          ...range(w < 1600 ? Math.max(1, Math.round(w / 800)) : w < 2600 ? 0 : Math.max(1, Math.round((w - 2450) / 800))).map((i) => regal(w < 1600 ? i : i + 1)),
        ], { front: "kaszmir", body: "orzech", worktop: "orzech", handle: "brak" });
      case "wlasny":
        return base(type, w, h, d, [M({ h: 900, d: 420, w: 800, drawers: 1, drawerH: 220, doors: 2, shelves: 1 })]);
    }
  };
  const design = make();
  return type === "wlasny" ? design : fitToWall(design);
}

/** Mebel z pierwszego ekranu strony: liczba segmentów rośnie razem z szerokością. */
export function heroDesign(width: number, front: Design["finish"]["front"]): Design {
  const n = Math.max(2, Math.round(width / 620));
  const kinds = [
    { doors: 1 as const, shelves: 0 },
    { drawers: 4, drawerH: 193, shelves: 0, front },
    { shelves: 1 },
    { doors: 1 as const, shelves: 0 },
    { drawers: 2, drawerH: 386, shelves: 0 },
    { shelves: 1 },
    { doors: 1 as const, shelves: 0, front },
  ];
  const modules = range(n).map((i) => ({ ...M({ h: 852, d: 420, w: 600, ...kinds[i % kinds.length] }), id: `h${i}` }));
  return fitToWall(base("salon", width, 2600, 3200, modules, { front: "kaszmir", body: "orzech", worktop: "orzech", handle: "brak" }));
}
