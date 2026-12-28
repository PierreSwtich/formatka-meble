/**
 * PROPOZYCJA DO ZATWIERDZENIA. Liczby poniżej wymyślono na potrzeby szkicu, nie pochodzą od firmy.
 * Po sprawdzeniu popraw je i zmień `zatwierdzone` na true; do tego czasu `npm run build` przypomina o nich.
 * Z tych wartości korzystają: strona /zasady/, FAQ i kontakt.
 */
export const ZASADY = {
  zatwierdzone: false,
  wycenaDni: 3,
  pomiarKm: 50,
  zaliczkaProcent: 30,
  gwarancjaLata: 2,
  usterkaDni: 14, // ustawowy termin odpowiedzi na reklamację konsumenta, nie wydłużać
  terminTygodnie: 8, // z obecnej strony
};
export const OBSZAR = ["Sierpc", "Płock", "Rypin", "Lipno", "Żuromin", "Raciąż", "Drobin", "Gostynin"];
const z = ZASADY;

export const SEKCJE: { tytul: string; punkty: { co: string; po: string }[] }[] = [
  {
    tytul: "Zanim zamówisz",
    punkty: [
      { co: "Wycena", po: `Bezpłatna i bez zobowiązań. Wstępną wysyłamy w ciągu ${z.wycenaDni} dni roboczych od otrzymania wymiarów lub projektu.` },
      { co: "Pomiar", po: `Bezpłatny do ${z.pomiarKm} km od Sierpca. Dalej podajemy koszt dojazdu, zanim się umówimy.` },
      { co: "Obszar", po: `${OBSZAR.join(", ")} i okolice. Mieszkasz gdzie indziej? Zapytaj, a powiemy, czy damy radę.` },
      { co: "Projekt", po: "Poprawiamy go z Tobą, aż będzie pasował. Do produkcji trafia dopiero wersja, którą zaakceptujesz." },
    ],
  },
  {
    tytul: "Umowa i płatność",
    punkty: [
      { co: "Umowa", po: "Na piśmie, z projektem, listą materiałów, ceną i terminem." },
      { co: "Zaliczka", po: `${z.zaliczkaProcent}% ceny przy podpisaniu umowy. Resztę płacisz po montażu i odbiorze.` },
      { co: "Termin", po: `Do ${z.terminTygodnie} tygodni od podpisania umowy i akceptacji projektu.` },
      { co: "Zmiany po akceptacji", po: "Możliwe, dopóki nie zaczniemy ciąć płyt. Nową cenę i termin potwierdzamy wcześniej na piśmie." },
      { co: "Rezygnacja", po: "Meble robimy według Twojego projektu, więc 14-dniowe prawo odstąpienia od umowy zawartej na odległość lub poza lokalem co do zasady ich nie obejmuje. Przypominamy o tym przed podpisaniem umowy." },
    ],
  },
  {
    tytul: "Po montażu",
    punkty: [
      { co: "Odbiór", po: "Razem sprawdzamy drzwi, szuflady i wykończenie. Uwagi wpisujemy do protokołu i usuwamy." },
      { co: "Gwarancja", po: `${z.gwarancjaLata} lata na wykonanie i montaż. Zawiasy, prowadnice i sprzęty mają gwarancję swoich producentów.` },
      { co: "Twoje prawa", po: "Gwarancja ich nie ogranicza. Jeśli kupujesz jako konsument, odpowiadamy z mocy prawa za niezgodność mebli z umową, która ujawni się w ciągu 2 lat od dostarczenia." },
      { co: "Usterka", po: `Wyślij zdjęcie i krótki opis. Na reklamację odpowiadamy najpóźniej w ${z.usterkaDni} dni.` },
    ],
  },
];
