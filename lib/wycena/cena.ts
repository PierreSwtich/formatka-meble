import { CENNIK, PRZESUWNE, ROG_MM, SKLADNIKI, SZYBKA, ZAPAS, type Mebel, type Standard } from "@/content/cennik";
import type { Design } from "@/lib/projekt/model";
import { makeSpec } from "@/lib/projekt/spec";

export type Vat = 8 | 23;
export interface Zakres { od: number; do: number }
export interface Szybka { mebel: Mebel; szer: number; druga?: number; przesuwne?: boolean; standard: Standard; vat: Vat }

const sto = (n: number) => Math.round(n / 100) * 100;
const zakres = (lo: number, hi: number): Zakres => ({ od: Math.max(CENNIK.minimum, sto(lo)), do: Math.max(CENNIK.minimum + 500, sto(hi)) });

/** Szacunek z formularza: długość ściany razy stawka za metr. */
export function szybkaWycena(x: Szybka): Zakres {
  const m = SZYBKA[x.mebel], [lo, hi] = m.ceny[x.standard];
  const mm = x.szer + (x.mebel === "kuchnia" && x.druga ? Math.max(0, x.druga - ROG_MM) : 0);
  const k = (Math.max(1000, mm) / 1000) * (x.przesuwne && x.mebel === "szafa" ? PRZESUWNE : 1) * ((100 + x.vat) / 108);
  return zakres(lo * k, hi * k);
}

/** Szacunek z edytora: płyty, okucia i praca policzone z projektu. */
export function wycenaProjektu(design: Design, standard: Standard, vat: Vat = 8): Zakres | null {
  const szafki = design.modules.filter((m) => m.kind !== "gap").length;
  if (!szafki) return null;
  const s = makeSpec(design), c = SKLADNIKI[standard];
  const [lo, hi] = ([0, 1] as const).map((i) => {
    const material = s.boardM2 * ZAPAS.plyta * c.plyta[i] + s.frontM2 * ZAPAS.front * c.front[i] + s.backM2 * ZAPAS.hdf * c.hdf[i]
      + s.edgeMb * ZAPAS.okleina * c.okleina[i] + s.worktopMb * ZAPAS.blat * c.blat[i]
      + s.hinges * c.zawias[i] + s.slides * c.szuflada[i] + s.handles * c.uchwyt[i] + s.rods * c.drazek[i] + szafki * c.drobne[i];
    const praca = (s.boardM2 + s.frontM2) * c.pracaM2[i] + szafki * c.pracaSzafka[i];
    return ((material + praca) * (1 + c.montaz[i]) + c.stale[i]) * (1 + c.narzut[i]) * (1 + vat / 100);
  });
  // Wszystkie składniki rzadko są naraz najtańsze albo najdroższe, więc zwężamy widełki.
  const mid = (lo + hi) / 2, half = ((hi - lo) / 2) * 0.7;
  return zakres(mid - half, mid + half);
}

/** 13200 -> „13 200”, z twardą spacją. */
export const zl = (n: number) => String(n).replace(/\B(?=(\d{3})+$)/g, "\u00a0");
export const zakresTekst = (z: Zakres) => `${zl(z.od)}–${zl(z.do)}\u00a0zł`;
