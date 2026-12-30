import type { RoomType } from "@/lib/projekt/model";
/**
 * CENNIK DO ZATWIERDZENIA. To średnie rynkowe z grudnia 2026, a nie stawki Formatki.
 * Źródła i założenia: docs/research/04-ceny.md. Najlepiej sprawdzić je na 3-5 własnych, zakończonych wycenach.
 * Po wpisaniu własnych stawek ustaw `zatwierdzone: true`; zmieni się wtedy też opis pod wynikiem.
 * `pokazuj: false` wyłącza kwoty na całej stronie, a formularze działają dalej.
 */
export const CENNIK = { pokazuj: true, zatwierdzone: false, stan: "grudzień 2026", minimum: 2000 };

export type Standard = "podstawowy" | "komfort" | "premium";
export const STANDARDY: { id: Standard; nazwa: string; opis: string }[] = [
  { id: "podstawowy", nazwa: "Podstawowy", opis: "Fronty z płyty laminowanej, blat laminowany, zawiasy z cichym domykiem" },
  { id: "komfort", nazwa: "Komfort", opis: "Fronty lakierowane lub akrylowe, blat HPL albo kompaktowy, szuflady z pełnym wysuwem" },
  { id: "premium", nazwa: "Premium", opis: "Fronty frezowane, supermatowe lub fornir, blat z konglomeratu, okucia z najwyższej półki" },
];
type Od = readonly [number, number];

export type Mebel = "kuchnia" | "szafa" | "garderoba" | "lazienka" | "salon" | "przedpokoj" | "biuro";
/** Brutto z VAT 8% i montażem, za metr bieżący ściany. `typ` to układ startowy w edytorze.
 *  Garderoba (bez drzwi) i przedpokój są dopasowane do wyceny z edytora, żeby oba narzędzia pokazywały podobną cenę. Pilnuje tego test. */
export const SZYBKA: Record<Mebel, { nazwa: string; typ: RoomType; kategoria: string; szer: Od; start: number; ceny: Record<Standard, Od> }> = {
  kuchnia: { nazwa: "Kuchnia", typ: "kuchnia", kategoria: "Meble kuchenne", szer: [1200, 8000], start: 3600, ceny: { podstawowy: [2300, 3300], komfort: [3500, 5200], premium: [5500, 8000] } },
  szafa: { nazwa: "Szafa", typ: "szafa", kategoria: "Garderoby i szafy", szer: [800, 6000], start: 2700, ceny: { podstawowy: [1800, 2700], komfort: [2800, 4300], premium: [4300, 6000] } },
  garderoba: { nazwa: "Garderoba bez drzwi", typ: "garderoba", kategoria: "Garderoby i szafy", szer: [1000, 8000], start: 3000, ceny: { podstawowy: [1400, 2100], komfort: [1800, 2800], premium: [2400, 3700] } },
  lazienka: { nazwa: "Łazienka", typ: "lazienka", kategoria: "Zabudowy łazienkowe", szer: [600, 4000], start: 2000, ceny: { podstawowy: [2000, 3000], komfort: [3200, 4700], premium: [5000, 7500] } },
  salon: { nazwa: "Salon i RTV", typ: "salon", kategoria: "Zabudowy RTV", szer: [1200, 7000], start: 3400, ceny: { podstawowy: [1400, 2300], komfort: [2300, 3600], premium: [3600, 5500] } },
  przedpokoj: { nazwa: "Przedpokój", typ: "szafa", kategoria: "Garderoby i szafy", szer: [800, 5000], start: 1800, ceny: { podstawowy: [1700, 2700], komfort: [2800, 4300], premium: [4200, 5900] } },
  biuro: { nazwa: "Biuro i regały", typ: "biuro", kategoria: "Meble biurowe", szer: [1000, 8000], start: 3200, ceny: { podstawowy: [1300, 2000], komfort: [2000, 3000], premium: [3200, 4500] } },
};
/** Drzwi przesuwne zamiast otwieranych. */
export const PRZESUWNE = 1.2;
/** Kuchnia w L: róg liczy się raz. */
export const ROG_MM = 600;

/** Netto, zł. Używane do wyceny projektu z edytora. */
export interface Skladniki { plyta: Od; front: Od; hdf: Od; okleina: Od; blat: Od; zawias: Od; szuflada: Od; uchwyt: Od; drazek: Od; drobne: Od; pracaM2: Od; pracaSzafka: Od; montaz: Od; stale: Od; narzut: Od }
export const SKLADNIKI: Record<Standard, Skladniki> = {
  podstawowy: { plyta: [30, 40], front: [45, 80], hdf: [16, 20], okleina: [5, 6.5], blat: [160, 300], zawias: [8, 13], szuflada: [50, 90], uchwyt: [8, 16], drazek: [20, 30], drobne: [25, 35], pracaM2: [32, 42], pracaSzafka: [130, 175], montaz: [0.12, 0.14], stale: [400, 600], narzut: [0.2, 0.25] },
  komfort: { plyta: [34, 46], front: [230, 340], hdf: [16, 20], okleina: [5.5, 7.5], blat: [400, 800], zawias: [13, 20], szuflada: [110, 160], uchwyt: [12, 24], drazek: [25, 40], drobne: [30, 45], pracaM2: [40, 52], pracaSzafka: [165, 220], montaz: [0.12, 0.14], stale: [500, 800], narzut: [0.2, 0.26] },
  premium: { plyta: [42, 58], front: [360, 500], hdf: [18, 24], okleina: [7, 9], blat: [1000, 1700], zawias: [18, 24], szuflada: [160, 230], uchwyt: [20, 40], drazek: [40, 70], drobne: [40, 60], pracaM2: [52, 68], pracaSzafka: [210, 280], montaz: [0.12, 0.15], stale: [700, 1100], narzut: [0.22, 0.28] },
};
/** Odpady przy cięciu. */
export const ZAPAS = { plyta: 1.2, front: 1.1, hdf: 1.15, okleina: 1.1, blat: 1.05 };

export const W_CENIE = ["projekt i pomiar", "meble z okuciami i blatem", "dowóz i montaż"];
export const POZA_CENA = ["sprzęt AGD, zlew, bateria, umywalka i lustro", "oświetlenie, prąd i hydraulika", "demontaż starych mebli", "kosze cargo i podnośniki"];
export const OPIS_WYNIKU = CENNIK.zatwierdzone
  ? "To szacunek na podstawie podanych wymiarów i naszych orientacyjnych stawek, a nie oferta. Dokładną cenę podamy po pomiarze i wyborze materiałów."
  : "To szacunek na podstawie podanych wymiarów i średnich cen rynkowych, a nie oferta. Dokładną cenę podamy po pomiarze i wyborze materiałów.";
export const OPIS_VAT = "VAT 8% dotyczy zabudowy na stałe połączonej z mieszkaniem do 150 m² lub domem do 300 m². W innych przypadkach obowiązuje 23%. Stawkę potwierdzimy przed umową.";
