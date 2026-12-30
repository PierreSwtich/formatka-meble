"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { INTEGRACJE } from "@/content/integracje";

const KLUCZ = "formatka-meble:zgoda";
const czytaj = () => { try { return localStorage.getItem(KLUCZ); } catch { return null; } };

function wlaczGtm() {
  if (document.getElementById("gtm")) return;
  const w = window as unknown as { dataLayer?: unknown[] };
  (w.dataLayer ??= []).unshift({ "gtm.start": Date.now(), event: "gtm.js" });
  const s = document.createElement("script");
  s.id = "gtm"; s.async = true;
  s.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(INTEGRACJE.gtm)}`;
  document.head.append(s);
}

/** Pokazuje się tylko wtedy, gdy w content/integracje.ts jest identyfikator GTM. */
export function Zgoda() {
  const [pytaj, setPytaj] = useState(false);
  useEffect(() => {
    if (!INTEGRACJE.gtm) return;
    const z = czytaj();
    if (z === "tak") wlaczGtm(); else if (z !== "nie") setPytaj(true);
    const otworz = () => setPytaj(true);
    addEventListener("formatka:cookies", otworz);
    return () => removeEventListener("formatka:cookies", otworz);
  }, []);
  if (!pytaj) return null;
  const wybierz = (v: "tak" | "nie") => {
    const bylo = czytaj();
    try { localStorage.setItem(KLUCZ, v); } catch { /* tryb prywatny: zapytamy ponownie */ }
    setPytaj(false);
    if (v === "tak") wlaczGtm(); else if (bylo === "tak") location.reload();
  };
  return (
    <section className="cookies" aria-label="Zgoda na statystyki">
      <p>Chcemy liczyć odwiedziny, żeby poprawiać stronę. Zapiszemy w tym celu pliki cookie. Strona działa też bez nich. <Link href="/polityka-prywatnosci/">Polityka prywatności</Link></p>
      <div className="actions"><button type="button" className="btn btn--quiet btn--small" onClick={() => wybierz("nie")}>Odmawiam</button><button type="button" className="btn btn--quiet btn--small" onClick={() => wybierz("tak")}>Zgadzam się</button></div>
    </section>
  );
}

export function UstawieniaCookies() {
  return INTEGRACJE.gtm ? <li><button type="button" onClick={() => dispatchEvent(new Event("formatka:cookies"))}>Ustawienia cookies</button></li> : null;
}
