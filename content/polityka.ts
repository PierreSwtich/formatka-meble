import { FIRMA } from "./firma";
/**
 * Opisuje to, co strona naprawdę robi. Zmień ją, gdy dodasz statystyki, reklamy, mapę, czat,
 * newsletter albo zmienisz hosting lub pocztę.
 */
export const AKTUALIZACJA = "28 grudnia 2026";
export const POLITYKA: { tytul: string; tresc: (string | string[])[] }[] = [
  { tytul: "Kto odpowiada za Twoje dane", tresc: [
    `Administratorem danych jest Krzysztof Miklaszewski, prowadzący firmę ${FIRMA.firma}, ${FIRMA.adres}, ${FIRMA.miasto}, NIP ${FIRMA.nip}.`,
    `W sprawach danych pisz na ${FIRMA.email} albo dzwoń: ${FIRMA.telefony[0].label}.`,
  ] },
  { tytul: "Jakie dane zbieramy", tresc: [
    "Tylko te, które sam lub sama nam wyślesz, oraz podstawowe dane techniczne:",
    [
      "z formularza: imię, telefon lub e-mail, miejscowość, treść wiadomości i dodane pliki,",
      "z projektu: wymiary ściany, układ szafek, kolory i obraz mebli, jeśli wyślesz projekt do nas,",
      "z rozmowy, maila i umowy: to, co jest potrzebne do wyceny, pomiaru, wykonania i rozliczenia mebli,",
      "techniczne: adres IP, czas wejścia, adres otwieranej strony i rodzaj przeglądarki w dziennikach serwera.",
    ],
    "Na zdjęciach pomieszczeń nie pokazuj, proszę, osób ani dokumentów. Nie są nam potrzebne.",
  ] },
  { tytul: "Po co i na jakiej podstawie", tresc: [[
    "Wycena, pomiar, przygotowanie i wykonanie umowy: działania na Twoje żądanie przed umową i sama umowa (art. 6 ust. 1 lit. b RODO).",
    "Odpowiedź na pytania, które nie dotyczą zamówienia: nasz uzasadniony interes, czyli kontakt z osobami, które do nas piszą (art. 6 ust. 1 lit. f RODO).",
    "Faktury, podatki i reklamacje: obowiązki wynikające z przepisów (art. 6 ust. 1 lit. c RODO).",
    "Bezpieczeństwo strony, ochrona przed spamem oraz ustalenie i obrona roszczeń: nasz uzasadniony interes (art. 6 ust. 1 lit. f RODO).",
  ], "Nie wysyłamy newslettera i nie używamy Twoich danych do reklam."] },
  { tytul: "Jak długo je trzymamy", tresc: [[
    "Zapytania, z których nie powstało zamówienie: do 12 miesięcy od ostatniego kontaktu.",
    "Umowy i korespondencję o zamówieniu: do końca okresu przedawnienia roszczeń.",
    "Faktury i dokumenty księgowe: 5 lat od końca roku, w którym minął termin zapłaty podatku.",
    "Dzienniki serwera: przez czas ustawiony przez firmę hostingową.",
    "Licznik chroniący formularz przed spamem: skrót adresu IP z godzinami wysyłki. Przestaje działać po godzinie i jest kasowany przy następnym użyciu formularza na stronie.",
  ]] },
  { tytul: "Komu je przekazujemy", tresc: [
    "Nie sprzedajemy danych. Dostęp mają tylko ci, którzy pomagają nam w pracy, i tylko w potrzebnym zakresie:",
    [
      "SeoHost.pl, który utrzymuje stronę i pocztę,",
      "biuro rachunkowe,",
      "dostawcy i podwykonawcy, jeśli biorą udział w Twoim zamówieniu,",
      "kancelaria prawna, bank lub urząd, gdy wymaga tego sprawa albo prawo.",
    ],
    "Strona nie wysyła Twoich danych poza Europejski Obszar Gospodarczy.",
  ] },
  { tytul: "Pliki cookie i pamięć przeglądarki", tresc: [
    "Strona nie zapisuje plików cookie, nie ma statystyk odwiedzin ani narzędzi reklamowych. Dlatego nie pokazujemy okienka z prośbą o zgodę.",
    "Gdy projektujesz wnętrze, projekt zapisuje się w pamięci Twojej przeglądarki, żeby nie zniknął po zamknięciu strony. Jest to niezbędne do działania tej funkcji. My go nie widzimy, dopóki go nie wyślesz. Usuniesz go, czyszcząc dane tej strony w przeglądarce.",
    "Link do projektu zawiera cały projekt. Kto go dostanie, może zobaczyć projekt, ale nie Twoje dane kontaktowe.",
  ] },
  { tytul: "Linki do innych stron", tresc: [
    "Na stronie są zwykłe linki do Facebooka i Map Google. Te serwisy dostają Twoje dane dopiero, gdy w nie klikniesz, i działają według własnych zasad.",
  ] },
  { tytul: "Twoje prawa", tresc: [
    "Możesz poprosić o:",
    [
      "dostęp do danych i ich kopię,",
      "poprawienie lub usunięcie danych,",
      "ograniczenie przetwarzania,",
      "przeniesienie danych, które podałeś lub podałaś w związku z umową.",
    ],
    "Masz też prawo wnieść sprzeciw wobec przetwarzania opartego na naszym uzasadnionym interesie.",
    "Napisz do nas, a odpowiemy najpóźniej w ciągu miesiąca. Możesz też złożyć skargę do Prezesa Urzędu Ochrony Danych Osobowych, ul. Stanisława Moniuszki 1A, 00-014 Warszawa.",
  ] },
  { tytul: "Czy musisz podawać dane", tresc: [
    "Nie, ale bez imienia i telefonu lub e-maila nie odpowiemy na zapytanie. Nie podejmujemy wobec Ciebie decyzji automatycznie i nie tworzymy profili.",
  ] },
];
