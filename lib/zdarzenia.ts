/**
 * Zdarzenia lejka. Bez zgody i bez GTM nic nie opuszcza przeglądarki: trafiają tylko do window.dataLayer,
 * które czyta dopiero Google Tag Manager, jeśli go włączysz w content/integracje.ts.
 */
export type Zdarzenie = "wycena_start" | "wycena_wynik" | "projekt_start" | "projekt_eksport" | "zdjecie_szkic" | "termin_wybrany" | "formularz_wyslany" | "telefon_klik";

export function zdarzenie(nazwa: Zdarzenie, dane: Record<string, string | number> = {}) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { dataLayer?: unknown[] };
  (w.dataLayer ??= []).push({ event: nazwa, ...dane });
}

/** Skąd przyszedł klient: pamiętamy tylko do zamknięcia karty, w zmiennej, bez cookies. */
let wejscie = "";
export function zapamietajWejscie() {
  if (wejscie) return;
  const q = new URLSearchParams(location.search);
  const kampania = ["utm_source", "utm_medium", "utm_campaign"].map((k) => q.get(k)?.slice(0, 60)).filter(Boolean).join(" / ");
  let host = "";
  try { host = new URL(document.referrer).host; } catch { /* wejście bezpośrednie */ }
  wejscie = [`Pierwsza strona: ${location.pathname}`, host && host !== location.host && `Z: ${host}`, kampania && `Kampania: ${kampania}`].filter(Boolean).join("\n");
}
export const skadPrzyszedl = () => wejscie;
