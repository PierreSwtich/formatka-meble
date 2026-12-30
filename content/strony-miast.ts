import type { RoomType } from "@/lib/projekt/model";
/**
 * Strony miast. Nowa ma sens dopiero, gdy: firma tam pracuje, jest choć jedna prawdziwa realizacja z okolicy,
 * a tekst nie pasowałby do innego miasta po samej zmianie nazwy. Inaczej Google uzna ją za stronę-wydmuszkę.
 * indeksuj: false = strona istnieje i można do niej linkować w reklamie, ale nie trafia do Google ani mapy strony.
 */
export interface StronaMiasta {
  slug: string; miasto: string; tytul: string; meta: string; h1: string; lead: string; indeksuj: boolean;
  zabudowa: { h: string; p: string; typ: RoomType; w: number }[]; dojazd: string; pytania: { q: string; a: string }[];
}
export const STRONY_MIAST: StronaMiasta[] = [
  {
    slug: "meble-na-wymiar-plock", miasto: "Płock", indeksuj: true,
    tytul: "Meble na wymiar Płock: kuchnie, szafy | Formatka Meble",
    meta: "Kuchnie, szafy i łazienki na wymiar w Płocku: Podolszyce, Stare Miasto, nowe osiedla. Pracownia w Sierpcu, około 41 km od centrum Płocka.",
    h1: "Meble na wymiar w Płocku",
    lead: "Pracownię mamy w Sierpcu, około 41 km od centrum Płocka. Zacznij od szerokości ściany, a resztę sprawdzimy na miejscu.",
    zabudowa: [
      { h: "Bloki na Podolszycach", p: "Pierwsze bloki na Podolszycach Północnych powstawały od 1983 roku. W takich mieszkaniach kuchnia jest zwykle osobnym, niedużym pomieszczeniem, więc liczy się każdy centymetr przy pionie i kratce wentylacyjnej. Zacznij od wąskiego układu i sprawdź, ile szuflad się zmieści.", typ: "kuchnia", w: 2400 },
      { h: "Kamienice na Starym Mieście", p: "Wysokie pokoje i nierówne ściany to dobry powód, żeby zabudowa sięgała sufitu. Szczelinę między szafą a ścianą zakrywa listwa docięta na miejscu, dlatego przed produkcją mierzymy wnękę w kilku punktach.", typ: "szafa", w: 3000 },
      { h: "Nowe mieszkania z aneksem", p: "Gdy kuchnia jest częścią salonu, fronty widać z kanapy. Warto zaplanować wysoką zabudowę i ukryty okap, a rozmieszczenie gniazdek ustalić, zanim deweloper lub elektryk skończy pracę.", typ: "kuchnia", w: 3600 },
    ],
    dojazd: "Do centrum Płocka mamy około 41 km, na Podolszyce około 46 km, czyli mniej niż godzinę drogi. Pomiar umawiamy od razu.",
    pytania: [
      { q: "Odbieram mieszkanie za kilka miesięcy. Kiedy się odezwać?", a: "Najlepiej przed rozmieszczeniem gniazdek i przyłączy. Z rzutu od dewelopera ułożymy wstępny projekt, a dokładny pomiar zrobimy po tynkach i wylewkach." },
      { q: "Czy muszę przyjechać do Sierpca?", a: "Nie. Projekt możemy omówić przez telefon lub wideo, a materiały wybrać przy pomiarze. Jeśli wolisz obejrzeć próbki na miejscu, umów się wcześniej telefonicznie." },
    ],
  },
  {
    // Sochaczew jest 101 km od Sierpca, więc zaczyna się na odległość (strefa C w content/miasta.ts).
    slug: "meble-na-wymiar-sochaczew", miasto: "Sochaczew", indeksuj: true,
    tytul: "Meble na wymiar Sochaczew: kuchnie, szafy | Formatka",
    meta: "Kuchnie, szafy i zabudowy do nowych mieszkań i domów w Sochaczewie. Zaprojektuj online i wyślij do wyceny, zanim umówimy pomiar.",
    h1: "Meble na wymiar w Sochaczewie",
    lead: "Z Sierpca do Sochaczewa jest około 101 km, dlatego zaczynamy na odległość: od projektu, ceny i rozmowy. Na pomiar przyjeżdżamy, gdy wiesz już, że cena Ci odpowiada.",
    zabudowa: [
      { h: "Nowe mieszkanie", p: "Wyślij rzut od dewelopera. Na jego podstawie ułożymy szafki i wskażemy, gdzie potrzebne są gniazdka, woda i odpływ, zanim ściany zostaną zamknięte.", typ: "kuchnia", w: 3200 },
      { h: "Dom z garderobą", p: "Osobne pomieszczenie na ubrania zwykle nie potrzebuje frontów, więc budżet może pójść w szuflady i drążki. Układ sprawdzisz sam w edytorze.", typ: "garderoba", w: 3000 },
    ],
    dojazd: "Droga w jedną stronę zajmuje około 1 godziny i 40 minut. Koszt dojazdu podajemy przed wizytą, a przy większej zabudowie łączymy pomiar z omówieniem projektu.",
    pytania: [{ q: "Czy warto brać firmę z Sierpca?", a: "Przy całej kuchni lub kilku zabudowach naraz może się to opłacać. Przy jednej małej szafie dojazd zwykle będzie zbyt dużą częścią ceny i powiemy to otwarcie." }],
  },
];
