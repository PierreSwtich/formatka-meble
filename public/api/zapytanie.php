<?php
/**
 * Odbiera formularz ze strony i wysyła go e-mailem do biura.
 * Działa na zwykłym hostingu PHP 7.4+ (funkcja mail). Odpowiada zawsze JSON-em.
 */
declare(strict_types=1);

const DO_KOGO = 'biuro@formatka-meble.pl';
const NADAWCA = 'biuro@formatka-meble.pl'; // adres w domenie strony, inaczej poczta trafi do spamu
const MAKS_BAJTOW = 10 * 1024 * 1024;
const MAKS_PLIKOW = 8;
const ROZSZERZENIA = ['jpg', 'jpeg', 'png', 'webp', 'heic', 'pdf', 'dwg', 'dxf', 'skp', 'obj', 'glb', 'ifc', 'step', 'formatka', 'json', 'zip'];

require __DIR__ . '/wspolne.php';

function pole(string $nazwa, int $maks): string
{
    $v = $_POST[$nazwa] ?? '';
    if (!is_string($v) || !preg_match('//u', $v)) {
        return '';
    }
    return trim(preg_match('/^.{0,' . $maks . '}/us', $v, $m) ? $m[0] : '');
}

/** Jedna linia: bez znaków końca wiersza, żeby nie dało się dopisać nagłówków. */
function linia(string $nazwa, int $maks = 120): string
{
    return trim((string) preg_replace('/[\x00-\x1F\x7F]+/u', ' ', pole($nazwa, $maks)));
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    koniec(405, ['ok' => false, 'blad' => 'Użyj formularza na stronie.']);
}
if (!$_POST && (int) ($_SERVER['CONTENT_LENGTH'] ?? 0) > 0) {
    koniec(413, ['ok' => false, 'blad' => 'Pliki są za duże. Zmniejsz je albo wyślij e-mailem.']);
}
$nr = date('ymd') . '-' . strtoupper(bin2hex(random_bytes(2)));
if (linia('strona_www') !== '') { // pułapka na boty: człowiek tego pola nie widzi
    koniec(200, ['ok' => true, 'nr' => $nr]);
}

// Najwyżej 5 zgłoszeń na godzinę z jednego adresu. Zapisujemy tylko skrót adresu IP.
$licznik = plik_licznika('mail');
$czasy = ostatnie($licznik, 3600);
if (count($czasy) >= 5) {
    koniec(429, ['ok' => false, 'blad' => 'Dostaliśmy już od Ciebie kilka wiadomości. Spróbuj za godzinę albo zadzwoń.']);
}

$sprawa = linia('sprawa', 40);
$kategoria = linia('kategoria', 60);
$imie = linia('imie', 80);
$telefon = linia('telefon', 30);
$email = linia('email', 120);
$miejscowosc = linia('miejscowosc', 80);
$tresc = pole('tresc', 6000); // formularz wpuszcza 5000 znaków, zapas jest na podwójne końce linii
if (is_string($_POST['tresc'] ?? null) && preg_match_all('/./us', trim($_POST['tresc'])) > 6000) {
    koniec(422, ['ok' => false, 'blad' => 'Opis jest za długi. Skróć go do 5000 znaków albo dołącz jako plik.']);
}
$kontekst = pole('kontekst', 3000); // wycena orientacyjna, wybrane pory, skąd przyszedł klient

$emailOk = $email !== '' && filter_var($email, FILTER_VALIDATE_EMAIL) !== false;
if ($imie === '' || $kategoria === ''
    || ($telefon === '' && $email === '') || ($email !== '' && !$emailOk)) {
    koniec(422, ['ok' => false, 'blad' => 'Uzupełnij imię, temat i kontakt, a potem wyślij ponownie.']);
}

$zalaczniki = [];
$suma = 0;
$dodaj = function (array $p) use (&$zalaczniki, &$suma): void {
    if ($p['error'] === UPLOAD_ERR_NO_FILE) {
        return;
    }
    $surowa = basename((string) $p['name']);
    $nazwa = preg_replace('/[^\p{L}\p{N}._ -]+/u', '_', $surowa) ?? (string) preg_replace('/[^A-Za-z0-9._ -]+/', '_', $surowa);
    $roz = strtolower(pathinfo($nazwa, PATHINFO_EXTENSION));
    if ($p['error'] !== UPLOAD_ERR_OK || !is_uploaded_file($p['tmp_name']) || !in_array($roz, ROZSZERZENIA, true)) {
        koniec(422, ['ok' => false, 'blad' => 'Nie udało się przyjąć pliku „' . $nazwa . '”. Usuń go i spróbuj ponownie.']);
    }
    $suma += (int) $p['size'];
    if (count($zalaczniki) >= MAKS_PLIKOW + 2 || $suma > MAKS_BAJTOW + 2 * 1024 * 1024) {
        koniec(413, ['ok' => false, 'blad' => 'Pliki razem mogą mieć do 10 MB.']);
    }
    $zalaczniki[] = [$nazwa, (string) file_get_contents($p['tmp_name'])];
};
if (isset($_FILES['pliki']) && is_array($_FILES['pliki']['name'])) {
    foreach (array_keys($_FILES['pliki']['name']) as $i) {
        $dodaj(['name' => $_FILES['pliki']['name'][$i], 'tmp_name' => $_FILES['pliki']['tmp_name'][$i], 'error' => $_FILES['pliki']['error'][$i], 'size' => $_FILES['pliki']['size'][$i]]);
    }
}
if (isset($_FILES['projekt_obraz']) && is_string($_FILES['projekt_obraz']['name'])) {
    $dodaj($_FILES['projekt_obraz']);
}
$dane = pole('projekt_dane', 60000);
if ($dane !== '' && json_decode($dane) !== null) {
    $zalaczniki[] = ['projekt.json', $dane];
}
$opis = pole('projekt_opis', 12000);
if ($tresc === '' && $opis === '' && $kontekst === '' && !$zalaczniki) {
    koniec(422, ['ok' => false, 'blad' => 'Napisz choć jedno zdanie, czego potrzebujesz.']);
}

$tekst = "Zapytanie $nr\n\nSprawa: $sprawa\nKategoria: $kategoria\nImię: $imie\nTelefon: " . ($telefon ?: '-') . "\nE-mail: " . ($email ?: '-')
    . "\nMiejscowość: " . ($miejscowosc ?: '-') . "\n\n$tresc\n" . ($kontekst !== '' ? "\n----- ZE STRONY -----\n$kontekst\n" : '') . ($opis !== '' ? "\n----- PROJEKT ZE STRONY -----\n$opis\n\nPlik projekt.json otworzysz na stronie /projektuj/ (przycisk „Mam gotowy projekt”).\n" : '');

$kod = fn(string $s): string => '=?UTF-8?B?' . base64_encode($s) . '?=';
$granica = 'fm_' . bin2hex(random_bytes(12));
$naglowki = ['From: ' . $kod('Strona Formatka Meble') . ' <' . NADAWCA . '>', 'MIME-Version: 1.0', "Content-Type: multipart/mixed; boundary=\"$granica\""];
if ($emailOk) {
    $naglowki[] = "Reply-To: <$email>";
}
$tresc_maila = "--$granica\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n" . chunk_split(base64_encode($tekst));
foreach ($zalaczniki as [$nazwa, $bajty]) {
    $n = $kod($nazwa);
    $tresc_maila .= "--$granica\r\nContent-Type: application/octet-stream; name=\"$n\"\r\nContent-Disposition: attachment; filename=\"$n\"\r\nContent-Transfer-Encoding: base64\r\n\r\n" . chunk_split(base64_encode($bajty));
}
$tresc_maila .= "--$granica--\r\n";

if (!mail(DO_KOGO, $kod("$sprawa: $kategoria, $imie ($nr)"), $tresc_maila, implode("\r\n", $naglowki), '-f' . NADAWCA)) {
    koniec(502, ['ok' => false, 'blad' => 'Serwer poczty nie odpowiedział. Dane są nadal w formularzu, spróbuj za chwilę.']);
}
foreach (glob(sys_get_temp_dir() . '/formatka_*') ?: [] as $stary) { // liczniki starsze niż doba
    if (@filemtime($stary) < time() - 86400) {
        @unlink($stary);
    }
}
dopisz($licznik, $czasy);

// Opcjonalnie: to samo zgłoszenie do CRM, arkusza albo Make/Zapier. Bez załączników. Błąd nie psuje wysyłki.
$webhook = (string) (ustawienia()['webhook_url'] ?? '');
if (strncmp($webhook, 'https://', 8) === 0 && function_exists('curl_init')) {
    $json = (string) json_encode(compact('nr', 'sprawa', 'kategoria', 'imie', 'telefon', 'email', 'miejscowosc', 'tresc', 'kontekst') + ['projekt' => json_decode($dane !== '' ? $dane : 'null')], JSON_UNESCAPED_UNICODE);
    $c = curl_init($webhook);
    curl_setopt_array($c, [
        CURLOPT_POST => true, CURLOPT_RETURNTRANSFER => true, CURLOPT_CONNECTTIMEOUT => 3, CURLOPT_TIMEOUT => 5,
        CURLOPT_HTTPHEADER => ['Content-Type: application/json', 'X-Formatka-Podpis: ' . hash_hmac('sha256', $json, (string) (ustawienia()['webhook_sekret'] ?? ''))],
        CURLOPT_POSTFIELDS => $json,
    ]);
    if (curl_exec($c) === false || curl_getinfo($c, CURLINFO_RESPONSE_CODE) >= 400) {
        error_log("formatka: webhook nie przyjął zgłoszenia $nr");
    }
}
koniec(200, ['ok' => true, 'nr' => $nr]);
