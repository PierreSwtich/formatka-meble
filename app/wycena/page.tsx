import type { Metadata } from "next";
import { Crumbs } from "@/components/Ld";
import { Kalkulator } from "@/components/wycena/Kalkulator";

export const metadata: Metadata = { title: { absolute: "Wycena mebli na wymiar online | Formatka Meble" }, description: "Policz orientacyjną cenę kuchni, szafy lub łazienki dla swojej ściany. Wynik od razu, bez podawania danych. Dokładną wycenę sprawdza człowiek.", alternates: { canonical: "/wycena/" } };

export default function Wycena() {
  return (
    <div className="container page">
      <Crumbs items={[["/wycena/", "Wycena"]]} />
      <div className="page__head"><h1>Wycena mebli na wymiar</h1><p className="lead">Cztery pytania i widełki ceny dla Twojej ściany. Telefon podajesz dopiero, gdy chcesz dokładnej wyceny.</p></div>
      <Kalkulator />
    </div>
  );
}
