import { makeModule, type Design, type Module, type RoomType } from "@/lib/projekt/model";

export interface Block { id: string; name: string; make: (d: Design) => Module; for?: RoomType[] }
const tall = (d: Design) => Math.min(d.room.h - 100, 2400);
/** Nowa szafka dostaje wysokość i głębokość sąsiadek, żeby blat i fronty szły w jednej linii. */
const low = (d: Design) => { const m = d.modules.find((x) => x.row === "floor" && x.h <= 950 && x.kind === "cabinet"); return { h: m?.h ?? 820, d: m?.d ?? 560 }; };
const high = (d: Design) => { const m = d.modules.find((x) => x.row === "floor" && x.h > 1300); return { h: m?.h ?? tall(d), d: m?.d ?? 560 }; };
const hung = (d: Design) => { const m = d.modules.find((x) => x.row === "wall"); return { row: "wall" as const, h: m?.h ?? 720, d: m?.d ?? 330 }; };

export const BLOCKS: Block[] = [
  { id: "drzwi", name: "Szafka z drzwiami", make: (d) => makeModule({ ...low(d), w: 800, doors: 2, shelves: 1 }) },
  { id: "szuflady", name: "Szuflady", make: (d) => { const s = low(d); const n = s.h > 600 ? 3 : s.h > 400 ? 2 : 1; return makeModule({ ...s, w: 600, drawers: n, drawerH: Math.floor((s.h - 80) / n), shelves: 0 }); } },
  { id: "slupek", name: "Wysoka szafa", make: (d) => makeModule({ ...high(d), w: 800, doors: 2, shelves: 5 }) },
  { id: "drazek", name: "Szafa z drążkiem", make: (d) => makeModule({ ...high(d), w: 900, doors: 2, rod: true, shelves: 1 }) },
  { id: "regal", name: "Otwarty regał", make: (d) => makeModule({ ...high(d), d: 350, w: 700, shelves: 5 }) },
  { id: "wiszaca", name: "Szafka wisząca", make: (d) => makeModule({ ...hung(d), w: 800, doors: 2, shelves: 1 }) },
  { id: "polka", name: "Otwarta wisząca", make: (d) => makeModule({ ...hung(d), h: 360, w: 800, shelves: 0 }) },
  { id: "zlew", name: "Szafka ze zlewem", for: ["kuchnia", "lazienka", "wlasny"], make: (d) => makeModule({ ...low(d), w: 800, doors: 2, shelves: 0, equipment: "sink" }) },
  { id: "piekarnik", name: "Miejsce na piekarnik", for: ["kuchnia", "wlasny"], make: (d) => makeModule({ ...low(d), w: 600, drawers: 1, drawerH: 145, shelves: 0, equipment: "oven" }) },
  { id: "biurko", name: "Biurko", for: ["dziecko", "biuro", "salon", "wlasny"], make: () => makeModule({ kind: "desk", h: 720, d: 600, w: 1200, shelves: 0 }) },
  { id: "przerwa", name: "Wolne miejsce", make: (d) => makeModule({ kind: "gap", w: 600, h: low(d).h, shelves: 0 }) },
];
