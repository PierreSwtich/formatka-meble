import type { RoomType } from "@/lib/projekt/model";
import type { Mebel } from "./cennik";

export interface Usluga {
  slug: string; anchor: string; /** Tytuł i opis w wynikach Google: do 60 i 155 znaków. */ tytul: string; meta: string; cennik?: Mebel; nazwa: string; skrot: string; typ: RoomType; foto: string; alt: string;
  kategoria: string; lead: string; opis: string; ustalamy: { co: string; po: string }[];
}

export const USLUGI: Usluga[] = [
  {
    slug: "kuchnie", tytul: "Kuchnie na wymiar Sierpc, Płock | Formatka Meble",
    meta: "Kuchnie na wymiar w Sierpcu, Płocku i okolicach: do bloku i do domu, także pod skosem. Ułóż szafki w 3D i wyślij projekt do wyceny.", cennik: "kuchnia",
    anchor: "kuchnia", nazwa: "Kuchnie na wymiar", skrot: "Kuchnie", typ: "kuchnia", foto: "kuchnia", kategoria: "Meble kuchenne",
    alt: "Kuchnia w kształcie litery L z burgundowymi frontami i wiszącymi szafkami w orzechu",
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
    slug: "szafy-i-garderoby", tytul: "Szafy i garderoby na wymiar Sierpc, Płock | Formatka",
    meta: "Szafy wnękowe, przesuwne i garderoby od ściany do ściany. Projekt, pomiar i montaż w Sierpcu, Płocku i okolicach. Zaprojektuj wnętrze szafy online.", cennik: "szafa",
    anchor: "szafa", nazwa: "Szafy i garderoby na wymiar", skrot: "Szafy i garderoby", typ: "szafa", foto: "szafa", kategoria: "Garderoby i szafy",
    alt: "Wysoka jasna szafa we wnęce z otwartymi drzwiami, wewnątrz ubrania i szuflady w orzechu",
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
    slug: "lazienki", tytul: "Meble łazienkowe na wymiar Sierpc, Płock | Formatka",
    meta: "Szafka pod umywalkę, słupek i zabudowa pralki w jednym wymiarze. Meble łazienkowe na zamówienie w Sierpcu, Płocku i okolicach.", cennik: "lazienka",
    anchor: "lazienka", nazwa: "Meble łazienkowe na wymiar", skrot: "Łazienki", typ: "lazienka", foto: "lazienka", kategoria: "Zabudowy łazienkowe",
    alt: "Łazienka z szafką pod umywalkę w orzechu i burgundowym słupkiem",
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
    slug: "pokoj-dziecka", tytul: "Meble do pokoju dziecka na wymiar | Formatka Meble",
    meta: "Biurko pod oknem, szafa, regał i szuflady dopasowane do pokoju i wieku dziecka. Meble na wymiar w Sierpcu, Płocku i okolicach.",
    anchor: "dzieci", nazwa: "Meble do pokoju dziecka", skrot: "Pokój dziecka", typ: "dziecko", foto: "dziecko", kategoria: "Meble do pokoju dziecięcego",
    alt: "Pokój dziecka z długim biurkiem pod oknem, regałem i siedziskiem ze schowkami",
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
    slug: "meble-biurowe", tytul: "Meble biurowe na wymiar Sierpc, Płock | Formatka",
    meta: "Biurka, regały na dokumenty i zabudowy do domowego gabinetu i firmy. Meble biurowe na wymiar w Sierpcu, Płocku i okolicach.", cennik: "biuro",
    anchor: "biuro", nazwa: "Meble biurowe", skrot: "Biuro", typ: "biuro", foto: "biuro", kategoria: "Meble biurowe",
    alt: "Domowy gabinet z regałem w orzechu na całą ścianę i wbudowanym biurkiem",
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
    slug: "zabudowy-rtv", tytul: "Zabudowa RTV na wymiar Sierpc, Płock | Formatka",
    meta: "Ściana pod telewizor z ukrytymi kablami, półkami i szafkami. Zabudowy RTV na wymiar w Sierpcu, Płocku i okolicach. Podaj wymiar ściany i wyślij projekt.", cennik: "salon",
    anchor: "salon", nazwa: "Zabudowy RTV na wymiar", skrot: "Salon i RTV", typ: "salon", foto: "salon", kategoria: "Zabudowy RTV",
    alt: "Salon z długą burgundową szafką pod telewizorem i regałem w orzechu",
    lead: "Telewizor, książki i kable na jednej ścianie.",
    opis: "Niska szafka od ściany do ściany, słupek na sprzęt i półki na to, co chcesz pokazać. Miejsce na przewody i dostęp do gniazdek planujemy, zanim powstaną fronty.",
    ustalamy: [
      { co: "Telewizor", po: "przekątna, wysokość i sposób zawieszenia" },
      { co: "Gniazdka", po: "gdzie są i czy da się je jeszcze przesunąć" },
      { co: "Sprzęt", po: "dekoder, konsola, wentylacja szafki" },
      { co: "Półki", po: "co ma być na widoku, a co za frontem" },
    ],
  },
  {
    slug: "na-zamowienie", tytul: "Nietypowe meble na zamówienie | Formatka Meble",
    meta: "Regał na kolekcję, toaletka, biblioteczka, zabudowa trudnej wnęki. Powiedz, co ma się zmieścić, a dobierzemy wymiary i materiał.",
    anchor: "inne", nazwa: "Nietypowe meble na zamówienie", skrot: "Skosy i nietypowe", typ: "wlasny", foto: "skos", kategoria: "Zamówienie indywidualne",
    alt: "Szafa dopasowana do skosu na poddaszu z otwartą częścią w orzechu",
    lead: "Skos, krzywa wnęka, regał na kolekcję, toaletka.",
    opis: "Biblioteczki, zabudowy pod skosem i pojedyncze meble, które trudno kupić gotowe. Powiedz, co ma się w nich zmieścić, a wymiary wyjdą z tego same.",
    ustalamy: [
      { co: "Zawartość", po: "co dokładnie ma tam stać" },
      { co: "Miejsce", po: "wymiary wnęki albo ściany" },
      { co: "Styl", po: "zdjęcia, które Ci się podobają" },
      { co: "Termin", po: "czy jest ważna data" },
    ],
  },
];
