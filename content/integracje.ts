/**
 * Przełączniki integracji. Wszystko jest opcjonalne: bez nich strona działa na własnych formularzach.
 * Tajne klucze (AI, webhook) NIE trafiają tutaj, tylko do pliku na serwerze: patrz docs/integracje.md.
 */
export type Kalendarz = "brak" | "calendly" | "calcom" | "google";

export const INTEGRACJE = {
  /**
   * Rezerwacja terminów na /umow-pomiar/.
   * "brak": klient wybiera pasujące pory, a biuro oddzwania.
   * "calendly": adres np. "https://calendly.com/nazwa/pomiar"
   * "calcom":   adres np. "https://cal.com/nazwa/pomiar"
   * "google":   adres strony rezerwacji z Kalendarza Google
   */
  kalendarz: { dostawca: "brak" as Kalendarz, adres: "" },

  /**
   * Szkic układu szafek ze zdjęcia. Teraz wyłączony: decyzja i kroki w docs/szkic-ai.md.
   * Do testów zbuduj osobną kopię ze zmienną NEXT_PUBLIC_SZKIC_AI=1. Na stałe wpisz tu true.
   */
  szkicAi: process.env.NEXT_PUBLIC_SZKIC_AI === "1",

  /** Identyfikator Google Tag Manager, np. "GTM-XXXX". Ładuje się dopiero po zgodzie na cookies. */
  gtm: "",

  /**
   * Nazwa odbiorcy zgłoszeń z webhooka, np. "Make (Celonis, Czechy)". Sam adres wpisujesz na serwerze,
   * ale bez tej nazwy polityka prywatności nie wspomni, że dane tam trafiają.
   */
  webhook: "",
};
