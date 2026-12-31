/**
 * Prawdziwe realizacje. Lista jest pusta, dopóki nie ma własnych zdjęć i zgody klientów; strona pokazuje wtedy opinie.
 * Zdjęcia: public/img/realizacje/, szerokość 1600 px, WebP. Nie dodawaj tu wizualizacji ani obrazów z AI.
 *
 * Przykład wpisu:
 * { tytul: "Kuchnia ze skosem", miasto: "Sierpc", rok: 2026, zdjecia: ["kuchnia-skos-1.webp"], alt: "Biała kuchnia pod skosem",
 *   wymiar: "340 × 230 cm", material: "MDF lakierowany, blat kompaktowy", trudnosc: "Skos od wysokości 140 cm", cena: "około 24 000 zł", usluga: "kuchnie" }
 */
export interface Realizacja { tytul: string; miasto: string; rok: number; zdjecia: string[]; alt: string; wymiar: string; material: string; trudnosc?: string; /** Tylko za zgodą klienta. */ cena?: string; usluga: string }
export const REALIZACJE: Realizacja[] = [];
