import type { RoomType } from "@/lib/projekt/model";

export interface Usluga {
  slug: string; anchor: string; nazwa: string; skrot: string; typ: RoomType; foto: string; alt: string;
  kategoria: string; lead: string; opis: string; ustalamy: { co: string; po: string }[];
}

export const USLUGI: Usluga[] = [
  {
    slug: "kuchnie", anchor: "kuchnia", nazwa: "Kuchnie na wymiar", skrot: "Kuchnie", typ: "kuchnia", foto: "kuchnia-drewno", kategoria: "Meble kuchenne",
    alt: "Kuchnia z wysoką zabudową w ciemnym drewnie i stołem przy wyspie",
    lead: "Kuchnia zaczyna się od rozmowy o tym, jak gotujesz.",
    opis: "Projektant pyta o codzienne nawyki, podpowiada rozwiązania techniczne i układa szafki tak, żeby kuchnia była wygodna, a nie tylko ładna. Nietypowe wymiary i skosy też robimy.",
    ustalamy: [
      { co: "Przyłącza", po: "gdzie są woda, prąd, gaz i wentylacja" },
      { co: "Sprzęty", po: "modele i wymiary piekarnika, lodówki, zmywarki, płyty" },
      { co: "Blat", po: "wysokość robocza dopasowana do domowników" },
      { co: "Przechowywanie", po: "co ma być pod ręką, a co może stać wyżej" },
    ],
  },
  {
    slug: "szafy-i-garderoby", anchor: "szafa", nazwa: "Szafy i garderoby", skrot: "Szafy i garderoby", typ: "szafa", foto: "szafa", kategoria: "Garderoby i szafy",
    alt: "Szafa we wnęce z przesuwanymi drzwiami, półkami i szufladami",
    lead: "Szafa od ściany do ściany, bez pustych szczelin.",
    opis: "Układ wnętrza dobieramy do tego, co naprawdę trzymasz w szafie. Wnęka, skos albo osobne pomieszczenie na garderobę: zabudowa powstaje pod konkretny wymiar.",
    ustalamy: [
      { co: "Wieszanie", po: "ile miejsca na długie płaszcze, ile na koszule" },
      { co: "Szuflady i półki", po: "proporcje między nimi, wysokości" },
      { co: "Drzwi", po: "otwierane, przesuwne albo ich brak" },
      { co: "Wnęka", po: "krzywe ściany i skosy sprawdzamy podczas pomiaru" },
    ],
  },
  {
    slug: "lazienki", anchor: "lazienka", nazwa: "Zabudowy łazienkowe", skrot: "Łazienki", typ: "lazienka", foto: "lazienka", kategoria: "Zabudowy łazienkowe",
    alt: "Łazienka z długim blatem, dwiema umywalkami i białymi szafkami",
    lead: "Meble, które mają znosić wilgoć przez lata.",
    opis: "W łazience najważniejszy jest materiał, dlatego dobieramy go do wilgotności pomieszczenia. Szafka pod umywalkę, słupek i lustro tworzą jedną całość z resztą wnętrza.",
    ustalamy: [
      { co: "Umywalka", po: "nablatowa czy wpuszczana, jedna czy dwie" },
      { co: "Rury", po: "wysokość odpływu i zaworów" },
      { co: "Pralka", po: "czy ma się schować w zabudowie" },
      { co: "Materiał", po: "wykończenie odporne na wodę i parę" },
    ],
  },
  {
    slug: "pokoj-dziecka", anchor: "dzieci", nazwa: "Meble dla dzieci", skrot: "Pokój dziecka", typ: "dziecko", foto: "pokoj-dziecka", kategoria: "Meble do pokoju dziecięcego",
    alt: "Pokój dziecka z długim białym biurkiem, szufladami i regałem",
    lead: "Dla młodszych miejsce do zabawy, dla starszych do nauki.",
    opis: "Meble dziecięce muszą być przede wszystkim funkcjonalne. Biurko pod oknem, szuflady na skarby i regał, który zmieści podręczniki.",
    ustalamy: [
      { co: "Wiek", po: "na ile lat meble mają wystarczyć" },
      { co: "Biurko", po: "szerokość, wysokość i światło" },
      { co: "Zasięg rąk", po: "co dziecko ma wyjąć samo" },
      { co: "Kolor", po: "fronty w różnych kolorach to żaden problem w projekcie" },
    ],
  },
  {
    slug: "meble-biurowe", anchor: "biuro", nazwa: "Meble biurowe", skrot: "Biuro", typ: "biuro", foto: "biuro", kategoria: "Meble biurowe",
    alt: "Gabinet z dużym drewnianym biurkiem i niską komodą",
    lead: "Domowy gabinet albo biuro firmy.",
    opis: "Biurka, regały na dokumenty i zabudowy pod sprzęt, w wymiarach, których nie ma w katalogach.",
    ustalamy: [
      { co: "Stanowiska", po: "ile osób pracuje i na czym" },
      { co: "Kable", po: "gdzie są gniazdka, gdzie przelotki w blacie" },
      { co: "Dokumenty", po: "segregatory, sejf, drukarka" },
      { co: "Klienci", po: "czy biuro ma też część do rozmów" },
    ],
  },
  {
    slug: "na-zamowienie", anchor: "inne", nazwa: "Meble na zamówienie", skrot: "Coś innego", typ: "salon", foto: "salon", kategoria: "Zamówienie indywidualne",
    alt: "Salon z zabudową ściany telewizyjnej, półkami i niską szafką",
    lead: "Regał na kolekcję, toaletka, ściana pod telewizor.",
    opis: "Biblioteczki, zabudowy RTV i pojedyncze meble, które trudno kupić gotowe. Powiedz, co ma się w nich zmieścić, a wymiary wyjdą z tego same.",
    ustalamy: [
      { co: "Zawartość", po: "co dokładnie ma tam stać" },
      { co: "Miejsce", po: "wymiary wnęki albo ściany" },
      { co: "Styl", po: "zdjęcia, które Ci się podobają" },
      { co: "Termin", po: "czy jest ważna data" },
    ],
  },
];
