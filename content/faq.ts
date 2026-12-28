import { OBSZAR, ZASADY as z } from "./zasady";

export interface Pytanie { q: string; a: string; link?: { href: string; label: string } }
/** Liczby o wycenie, pomiarze, zaliczce i gwarancji pochodzą z content/zasady.ts. */
export const FAQ: { grupa: string; pytania: Pytanie[] }[] = [
  {
    grupa: "Zamówienie i termin",
    pytania: [
      { q: "Ile czeka się na meble?", a: `Do ${z.terminTygodnie} tygodni od podpisania umowy i akceptacji projektu.` },
      { q: "Gdzie robicie pomiar i montaż?", a: `${OBSZAR.join(", ")} i okolice. Jeśli mieszkasz dalej, podaj miejscowość w formularzu albo zadzwoń, a powiemy, czy damy radę.` },
      { q: "Jak wygląda zamówienie krok po kroku?", a: "Pomysł, zamówienie, projekt, realizacja, montaż. Najpierw rozmawiamy o potrzebach, potem robimy pomiar i projekt z wyceną, a po akceptacji zaczynamy produkcję i na końcu montujemy meble u Ciebie." },
      { q: "Robicie też nietypowe wnęki i skosy?", a: "Tak, meble na wymiar są właśnie od tego. Skosy i krzywe ściany zaznacz w uwagach i dołącz zdjęcie. Dokładne wymiary sprawdzamy podczas pomiaru." },
    ],
  },
  {
    grupa: "Wycena",
    pytania: [
      { q: "Ile kosztują meble na wymiar?", a: "To zależy od wymiarów, materiałów, okuć i liczby szuflad, dlatego nie podajemy cen „od”. Wyślij projekt, a przygotujemy wycenę dla Twojej ściany.", link: { href: "/projektuj/", label: "Zaprojektuj i wyślij do wyceny" } },
      { q: "Co przygotować do wyceny?", a: "Wystarczy szerokość i wysokość ściany, zdjęcie miejsca i kilka słów o tym, co ma się zmieścić. Jeśli masz inspiracje, dołącz je. Na ich podstawie projektanci przygotowują szkic do rozmowy." },
      { q: "Mam już projekt od kogoś innego. Wycenicie go?", a: "Tak. Dodaj PDF, zdjęcie, rysunek albo plik z programu i napisz, czy ma zostać bez zmian, czy coś poprawić.", link: { href: "/projektuj/?start=plik", label: "Wyślij gotowy projekt" } },
    ],
  },
  {
    grupa: "Umowa, płatność i gwarancja",
    pytania: [
      { q: "Ile kosztuje wycena i pomiar?", a: `Wycena jest bezpłatna, a wstępną wysyłamy w ciągu ${z.wycenaDni} dni roboczych. Pomiar jest bezpłatny do ${z.pomiarKm} km od Sierpca. Dalej koszt dojazdu podajemy przed wizytą.` },
      { q: "Jaka jest zaliczka?", a: `${z.zaliczkaProcent}% ceny przy podpisaniu umowy. Resztę płacisz po montażu i odbiorze.`, link: { href: "/zasady/", label: "Wszystkie zasady współpracy" } },
      { q: "Czy meble mają gwarancję?", a: `Tak, ${z.gwarancjaLata} lata na wykonanie i montaż. Okucia i sprzęty mają gwarancję producentów. Gwarancja nie ogranicza Twoich praw konsumenta.` },
      { q: "Czy mogę zrezygnować z zamówienia?", a: "Do podpisania umowy tak, bez kosztów. Później zasady określa umowa, bo meble powstają według Twojego projektu i co do zasady nie obejmuje ich 14-dniowe prawo odstąpienia." },
    ],
  },
  {
    grupa: "Projektowanie na stronie",
    pytania: [
      { q: "Czy muszę umieć projektować?", a: "Nie. Wybierasz pomieszczenie, wpisujesz wymiary ściany i dostajesz gotowy układ szafek, który możesz zmieniać. Błędy, na przykład za szeroką zabudowę, program pokaże od razu." },
      { q: "Czy mój projekt jest od razu zamówieniem?", a: "Nie. To punkt wyjścia do rozmowy. Projekt sprawdza człowiek, a do produkcji trafia dopiero wersja, którą zaakceptujesz po pomiarze." },
      { q: "Gdzie zapisuje się projekt?", a: "W Twojej przeglądarce, na tym urządzeniu. Do nas trafia dopiero wtedy, gdy wyślesz go do wyceny. Możesz też skopiować link albo pobrać plik." },
      { q: "Czy mogę wysłać projekt z formatka.app?", a: "Tak, dołącz plik .formatka albo zrzut ekranu. To osobny program innego autora, więc jego plików nie otworzysz w naszym konfiguratorze, ale obejrzymy je przy wycenie." },
      { q: "Czy kolory na ekranie są dokładne?", a: "Są orientacyjne. Konkretny dekor płyty, blatu i uchwyty wybieramy razem na etapie projektu." },
    ],
  },
];
