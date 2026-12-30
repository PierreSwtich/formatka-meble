<?php
/** Wspólne funkcje obu punktów wejścia: odpowiedź JSON, ustawienia, licznik zgłoszeń. */
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');
ini_set('display_errors', '0');

function koniec(int $kod, array $dane): void
{
    http_response_code($kod);
    echo json_encode($dane, JSON_UNESCAPED_UNICODE);
    exit;
}

/**
 * Tajne ustawienia leżą NAD katalogiem strony, więc nie da się ich pobrać przez przeglądarkę.
 * Wzór pliku: docs/formatka-ustawienia.przyklad.php. Bez niego działa sam formularz e-mail.
 */
function ustawienia(): array
{
    $plik = getenv('FORMATKA_USTAWIENIA') ?: dirname(__DIR__, 2) . '/formatka-ustawienia.php';
    $u = is_file($plik) ? require $plik : [];
    return is_array($u) ? $u : [];
}

/** Zapisujemy tylko skrót adresu IP. */
function plik_licznika(string $rodzaj, bool $wspolny = false): string
{
    return sys_get_temp_dir() . '/formatka_' . $rodzaj . '_' . hash('sha256', __DIR__ . ($wspolny ? '' : ($_SERVER['REMOTE_ADDR'] ?? '')));
}

/** Ile razy w ostatnich $okno sekundach. */
function ostatnie(string $plik, int $okno): array
{
    return array_values(array_filter(array_map('intval', explode(',', (string) @file_get_contents($plik))), fn($t) => $t > time() - $okno));
}

/**
 * Sprawdza limit i od razu zajmuje miejsce, pod jedną blokadą, więc równoczesne żądania go nie obejdą.
 * Gdy licznika nie da się zapisać, odmawia: bez niego każde żądanie kosztowałoby bez ograniczeń.
 */
function zajmij(string $plik, int $okno, int $limit): bool
{
    $f = @fopen($plik, 'c+');
    if (!$f || !flock($f, LOCK_EX)) {
        return false;
    }
    $czasy = array_values(array_filter(array_map('intval', explode(',', (string) stream_get_contents($f))), fn($t) => $t > time() - $okno));
    $ok = count($czasy) < $limit;
    if ($ok) {
        $czasy[] = time();
        $dane = implode(',', $czasy);
        $ok = ftruncate($f, 0) && rewind($f) && fwrite($f, $dane) === strlen($dane) && fflush($f);
    }
    flock($f, LOCK_UN);
    fclose($f);
    return $ok;
}

function dopisz(string $plik, array $czasy): void
{
    $czasy[] = time();
    @file_put_contents($plik, implode(',', $czasy), LOCK_EX);
}
