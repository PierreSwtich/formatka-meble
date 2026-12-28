# Formatka Meble: nowa strona

Strona firmowa z modułem „Zaprojektuj swoje wnętrze”. Buduje się do zwykłych plików HTML, więc działa na zwykłym hostingu z PHP.

## Uruchomienie

```
npm install
npm run dev        # podgląd: http://localhost:3000
npm test           # testy projektowania i formularza
npm run build      # gotowa strona w folderze out/
```

W podglądzie `npm run dev` nie ma PHP, więc formularz tylko sprawdza pola i mówi, że nic nie wysłano.

## Publikacja

1. Zrób kopię obecnej strony.
2. `npm run build`, potem wgraj **zawartość** `out/` do katalogu domeny, razem z ukrytym plikiem `api/.user.ini`.
3. Wyślij próbne zapytanie z załącznikiem i sprawdź skrzynkę oraz spam. Adresy odbiorcy i nadawcy są na górze `public/api/zapytanie.php`.

Formularz przetestowano na PHP 8.2 z przechwyconą pocztą, nie na docelowym hostingu.

## Gdzie co zmienić

| Co | Plik |
|---|---|
| Telefon, adres, godziny | `content/firma.ts` |
| Usługi | `content/oferta.ts` |
| Pytania i odpowiedzi | `content/faq.ts` |
| Zasady współpracy | `content/zasady.ts` |
| Polityka prywatności | `content/polityka.ts` |
| Opinie | `content/opinie.ts` |
| Zdjęcia | `public/img/` |
| Kolory i odstępy | `app/tokens.css` |
| Układy startowe pomieszczeń | `lib/projekt/templates.ts` |
| Dekory, limity wymiarów, ostrzeżenia | `lib/projekt/model.ts` |

## Przed publikacją

- [ ] Własne zdjęcia realizacji. Obecne pochodzą ze starej strony i są podpisane „Zdjęcia poglądowe”.
- [ ] **Zasady współpracy** (`content/zasady.ts`): zaliczka, gwarancja, darmowy pomiar, czas wyceny i lista miast to propozycje. Zatwierdź liczby i ustaw `zatwierdzone: true`.
- [ ] NIP w `content/firma.ts` pochodzi z profilu na Oferteo. Potwierdź go.
- [ ] Polityka prywatności (`content/polityka.ts`): sprawdź okresy przechowywania i odbiorców danych (biuro rachunkowe, dostawcy). Najlepiej, żeby przeczytał ją prawnik.
- [ ] Umowy powierzenia danych z hostingiem i biurem rachunkowym.
- [ ] Warsztat sprawdza dekory, wymiary i listę formatek. Lista jest wstępna, nie do cięcia.
- [ ] Treść odpowiedzi w FAQ.
- [ ] Ocena Google w `content/opinie.ts`: odśwież liczby i datę.
- [ ] Statystyki odwiedzin: nie są podłączone. Po dodaniu trzeba zmienić politykę i dodać zgodę na cookies.

Moduł projektowania napisano od zera. Nie zawiera kodu ani danych formatka.app; pliki `.formatka` można tylko dołączyć do zapytania.
