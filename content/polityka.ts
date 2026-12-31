import { FIRMA } from "./firma";
import { INTEGRACJE } from "./integracje";

const ai = INTEGRACJE.szkicAi, hak = INTEGRACJE.webhook as string, gtm = !!INTEGRACJE.gtm, kal = INTEGRACJE.kalendarz.dostawca !== "brak" && !!INTEGRACJE.kalendarz.adres;
const KAL = { brak: "", calendly: "Calendly LLC (USA)", calcom: "Cal.com, Inc. (USA)", google: "Google (Kalendarz Google)" }[INTEGRACJE.kalendarz.dostawca];
const jesli = (w: boolean, ...t: string[]) => (w ? t : []);
/**
 * Opisuje to, co strona naprawdę robi. Fragmenty o AI, kalendarzu i statystykach włączają się same
 * razem z przełącznikami w content/integracje.ts. Zmień ją, gdy dodasz statystyki, reklamy, mapę, czat,
 * newsletter albo zmienisz hosting lub pocztę.
 */
export const AKTUALIZACJA = "30 grudnia 2026";
export const POLITYKA: { tytul: string; tresc: (string | string[])[] }[] = [
  { tytul: "Kto odpowiada za Twoje dane", tresc: [
    `Administratorem danych jest Krzysztof Miklaszewski, prowadzący firmę ${FIRMA.firma}, ${FIRMA.adres}, ${FIRMA.miasto}, NIP ${FIRMA.nip}.`,
    `W sprawach danych pisz na ${FIRMA.email} albo dzwoń: ${FIRMA.telefony[0].label}.`,
  ] },
  { tytul: "Jakie dane zbieramy", tresc: [
    "Tylko te, które sam lub sama nam wyślesz, oraz podstawowe dane techniczne:",
    [
      "z formularza: imię, telefon lub e-mail, miejscowość, treść wiadomości, dodane pliki, wynik kalkulatora i pasujące terminy,",
      "razem z formularzem: adres strony, z której go wysyłasz, strona, od której zaczęła się wizyta, nazwa serwisu, z którego do nas trafiasz, oraz źródło i kampania zapisane w linku,",
      ...jesli(ai, "ze szkicu AI: zdjęcie ściany, jej wymiary i Twój opis potrzeb; zdjęcia nie zapisujemy na naszym serwerze, a dostawca AI może przechowywać przesłane dane do 30 dni,"),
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
    ...jesli(ai, "Szkic AI ze zdjęcia: Twoja zgoda (art. 6 ust. 1 lit. a RODO). Możesz jej nie dać i wysłać zdjęcie do projektanta."),
    ...jesli(gtm, "Statystyki odwiedzin: Twoja zgoda (art. 6 ust. 1 lit. a RODO), którą cofniesz w stopce strony."),
  ], "Nie wysyłamy newslettera i nie używamy Twoich danych do reklam."] },
  { tytul: "Jak długo je trzymamy", tresc: [[
    "Zapytania, z których nie powstało zamówienie: do 12 miesięcy od ostatniego kontaktu.",
    "Umowy i korespondencję o zamówieniu: do końca okresu przedawnienia roszczeń.",
    "Faktury i dokumenty księgowe: 5 lat od końca roku, w którym minął termin zapłaty podatku.",
    "Dzienniki serwera: przez czas ustawiony przez firmę hostingową.",
    "Licznik chroniący formularz przed spamem: skrót adresu IP z godzinami wysyłki. Przestaje działać po godzinie i jest kasowany przy użyciu formularza po upływie doby.",
  ]] },
  { tytul: "Komu je przekazujemy", tresc: [
    "Nie sprzedajemy danych. Dostęp mają tylko ci, którzy pomagają nam w pracy, i tylko w potrzebnym zakresie:",
    [
      "SeoHost.pl, który utrzymuje stronę i pocztę,",
      "biuro rachunkowe,",
      ...jesli(ai, "Anthropic (USA), dostawca AI, który przygotowuje szkic ze zdjęcia, tylko gdy z tego skorzystasz,"),
      ...jesli(kal, `${KAL}, dostawca kalendarza, dopiero gdy klikniesz „Pokaż wolne terminy”,`),
      ...jesli(!!hak, `${hak}, narzędzie, w którym porządkujemy zapytania z formularza,`),
      ...jesli(gtm, "Google, dostawca statystyk odwiedzin, tylko po Twojej zgodzie,"),
      "dostawcy i podwykonawcy, jeśli biorą udział w Twoim zamówieniu,",
      "kancelaria prawna, bank lub urząd, gdy wymaga tego sprawa albo prawo.",
    ],
    ai || kal || gtm || hak ? "Dostawcy spoza Europejskiego Obszaru Gospodarczego dostają dane tylko w opisanych wyżej przypadkach, na podstawie mechanizmów przewidzianych w RODO dla takiego przekazywania." : "Strona nie wysyła Twoich danych poza Europejski Obszar Gospodarczy.",
  ] },
  { tytul: "Pliki cookie i pamięć przeglądarki", tresc: [
    ...jesli(kal, `Kalendarz (${KAL}) może zapisać własne pliki cookie, gdy klikniesz „Pokaż wolne terminy”. Wcześniej się nie ładuje.`),
    gtm ? "Pliki cookie do statystyk zapisujemy tylko po Twojej zgodzie. Wybór pamięta przeglądarka, a zmienisz go w stopce strony." : kal ? "Poza tym strona nie zapisuje plików cookie i nie ma statystyk odwiedzin ani narzędzi reklamowych." : "Strona nie zapisuje plików cookie, nie ma statystyk odwiedzin ani narzędzi reklamowych. Dlatego nie pokazujemy okienka z prośbą o zgodę.",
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
