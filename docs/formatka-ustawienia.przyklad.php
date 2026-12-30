<?php
/**
 * Skopiuj jako formatka-ustawienia.php i wgraj NAD katalog strony (obok public_html, nie do środka).
 * Każda linia jest opcjonalna.
 */
return [
    // Szkic układu ze zdjęcia. Klucz z https://platform.claude.com, najlepiej z miesięcznym limitem wydatków.
    'anthropic_klucz' => '',
    'ai_limit_dzienny' => 40, // ile szkiców dziennie łącznie, potem formularz kieruje do projektanta

    // Zgłoszenia z formularza także do Make, Zapier, n8n albo CRM.
    'webhook_url' => '',
    'webhook_sekret' => '',
];
