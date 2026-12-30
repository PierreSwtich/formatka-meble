import type { Metadata } from "next";
import Link from "next/link";
import { ContactBand } from "@/components/ContactBand";
import { Crumbs } from "@/components/Ld";
import { Towns } from "@/components/Towns";
import { OBSZAR, ZASADY as z } from "@/content/zasady";

export const metadata: Metadata = { title: { absolute: "Gdzie robimy meble: Sierpc, Płock, Sochaczew | Formatka" }, description: "Sierpc, Płock, Rypin, Lipno, Żuromin, Raciąż, Drobin, a po ustaleniu projektu na odległość także Sochaczew. Zobacz, jak daleko dojeżdżamy i od czego zacząć w Twojej miejscowości.", alternates: { canonical: "/obszar-dzialania/" } };

export default function Obszar() {
  return (
    <>
      <div className="container page">
        <Crumbs items={[["/obszar-dzialania/", "Obszar działania"]]} />
        <div className="page__head"><h1>Gdzie mierzymy i montujemy meble</h1><p className="lead">Pracownia jest w Sierpcu. Na co dzień dojeżdżamy tam, gdzie da się wrócić przed wieczorem: {OBSZAR.join(", ")} i okolice. W Sochaczewie zaczynamy od projektu i ceny na odległość.</p></div>
        <section className="area"><div><h2>Odległość i pierwszy krok</h2><p className="lead">Pomiar jest bezpłatny do {z.pomiarKm} km drogi. Dalej podajemy koszt, zanim się umówimy.</p><Link className="link" href="/umow-pomiar/">Umów pomiar</Link></div><Towns /></section>
        <p className="note">Odległości i czasy drogi z centrum do centrum, bez korków. Nie ma Twojej miejscowości? Zadzwoń, powiemy, czy damy radę.</p>
      </div>
      <ContactBand />
    </>
  );
}
