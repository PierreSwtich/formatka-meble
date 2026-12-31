# Integracje

Strona działa bez żadnej z nich. Włączasz je pojedynczo. Po zmianie w `content/integracje.ts` uruchom `npm run build` i wgraj `out/`.

## Kalendarz: Calendly, Cal.com albo Google

W `content/integracje.ts`:

```ts
kalendarz: { dostawca: "calendly", adres: "https://calendly.com/TWOJA-NAZWA/pomiar" },
```

| Dostawca | `dostawca` | Adres |
|---|---|---|
| Calendly | `"calendly"` | link do rodzaju spotkania |
| Cal.com | `"calcom"` | `https://cal.com/nazwa/pomiar` |
| Google | `"google"` | adres strony rezerwacji do osadzenia |

- Kalendarz pojawia się na `/umow-pomiar/` i ładuje dopiero po kliknięciu. Jeśli nie wczyta się w 8 sekund, strona pokazuje telefon.
- Ustaw odstęp między spotkaniami z zapasem na dojazd i dodaj w kalendarzu pytanie o adres.
- Polityka prywatności uzupełni się sama. Dostawcy działają w USA, więc zaakceptuj ich umowę powierzenia danych.
- Sprawdzono z podstawionym skryptem Calendly. Z prawdziwym kontem przetestuj jedną rezerwację. Cal.com i Google nie były testowane.

## Szkic szafek ze zdjęcia (AI)

Wyłączony. Pełna lista rzeczy do testu i uruchomienia: [szkic-ai.md](szkic-ai.md).

1. Załóż klucz na https://platform.claude.com i ustaw miesięczny limit wydatków.
2. Skopiuj `docs/formatka-ustawienia.przyklad.php` jako `formatka-ustawienia.php`, wpisz klucz i wgraj plik **nad** katalog strony, obok `public_html`. Nigdy do środka i nigdy do repozytorium.
3. W `content/integracje.ts` ustaw `szkicAi: true`.

- Model `claude-opus-5-6` wymaga zgody konta na przechowywanie danych przez 30 dni. Gdy odmówi odpowiedzi, serwer dostawcy może użyć modelu zapasowego.
- Koszt jednego szkicu szacujemy na kilkanaście groszy. Sprawdź go po pierwszych próbach.
- Limity: 4 szkice na godzinę na osobę, 40 dziennie łącznie (`ai_limit_dzienny`).
- Zdjęcie jest zmniejszane w przeglądarce, traci dane o lokalizacji i nie zapisuje się na serwerze.
- Bez klucza, po błędzie lub po limicie klient wysyła zdjęcie do projektanta.
- Sprawdzono z podstawionym serwerem AI, nie z prawdziwym modelem. Przed włączeniem obejrzyj 10 szkiców z prawdziwych zdjęć.

## Zgłoszenia do CRM, Make, Zapier lub arkusza

W `formatka-ustawienia.php` wpisz `webhook_url` (musi zaczynać się od `https://`) i `webhook_sekret`.

Każde zgłoszenie idzie wtedy także jako JSON: `nr, sprawa, kategoria, imie, telefon, email, miejscowosc, tresc, kontekst, projekt`. Załączniki są tylko w e-mailu. Nagłówek `X-Formatka-Podpis` to HMAC-SHA256 całej treści. W `content/integracje.ts` wpisz też nazwę odbiorcy w `webhook`, wtedy polityka prywatności sama o nim wspomni.

## Statystyki

Wpisz identyfikator Google Tag Manager w `gtm`. Pojawi się pytanie o zgodę, a skrypt załaduje się dopiero po niej.

| Zdarzenie | Kiedy |
|---|---|
| `wycena_start`, `wycena_wynik` | pierwsza zmiana w kalkulatorze, przejście do formularza |
| `projekt_start`, `projekt_eksport` | wybór pomieszczenia, pobranie pliku |
| `zdjecie_szkic` | wynik szkicu AI |
| `termin_wybrany` | wskazanie lub rezerwacja terminu |
| `formularz_wyslany` | wysłane zapytanie. To główny cel |
| `telefon_klik` | kliknięcie numeru |

## Pliki CAD z edytora

| Plik | Otwiera się w |
|---|---|
| DXF, mm | AutoCAD, LibreCAD; w SketchUp ustaw skalę importu na milimetry |
| DAE | SketchUp, Sweet Home 3D |
| OBJ, mm | PRO100 od 5.20, Fusion, Blender |
| CSV | Excel |
| JSON | nasz edytor, bez strat |

Zgodność ustalono na podstawie dokumentacji programów. Pliku nie otwierano jeszcze w PRO100 ani w SketchUp. KD Max i Corpus: niepotwierdzone.
