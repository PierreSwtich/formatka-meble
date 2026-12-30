/**
 * Odległości drogowe i czasy dojazdu z centrum Sierpca (OpenStreetMap/OSRM, bez korków, grudzień 2026).
 * Strefy to propozycja do zatwierdzenia:
 *  A: od razu umawiamy pomiar. B: najpierw zdjęcia i widełki ceny, potem pomiar. C: najpierw rozmowa, dojazd wyceniamy.
 */
export type Strefa = "A" | "B" | "C";
export interface Miasto { nazwa: string; km: number; min: number; strefa: Strefa }
export const MIASTA: Miasto[] = [
  { nazwa: "Sierpc", km: 0, min: 0, strefa: "A" },
  { nazwa: "Rypin", km: 31, min: 41, strefa: "A" },
  { nazwa: "Żuromin", km: 34, min: 39, strefa: "A" },
  { nazwa: "Lipno", km: 38, min: 39, strefa: "A" },
  { nazwa: "Płock", km: 41, min: 45, strefa: "A" },
  { nazwa: "Płońsk", km: 58, min: 58, strefa: "B" },
  { nazwa: "Włocławek", km: 63, min: 66, strefa: "B" },
  { nazwa: "Gostynin", km: 67, min: 69, strefa: "B" },
  { nazwa: "Ciechanów", km: 74, min: 73, strefa: "B" },
  { nazwa: "Kutno", km: 90, min: 92, strefa: "C" },
  { nazwa: "Sochaczew", km: 101, min: 101, strefa: "C" },
  { nazwa: "Warszawa", km: 124, min: 113, strefa: "C" },
];
export const STREFY: Record<Strefa, string> = {
  A: "Pomiar umawiamy od razu.",
  B: "Najpierw wyślij zdjęcia i wymiary. Gdy cena Ci odpowiada, umawiamy pomiar.",
  C: "Zaczynamy od rozmowy i projektu na odległość. Przy większej zabudowie przyjeżdżamy na pomiar, a koszt dojazdu podajemy wcześniej.",
};
